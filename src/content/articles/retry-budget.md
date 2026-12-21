---
title: "주문 한 건이 재고 요청 아홉 건으로 늘어나는 과정"
description: "재시도 횟수와 시간의 상한을 계산하고, 응답이 끊긴 뒤 재고가 두 번 줄어드는 조건을 Python과 SQLite로 재현한다."
date: 2026-12-21
category: 분산 시스템
tags: [API, 멱등성, 복구]
section: knowledge
---

게이트웨이가 주문 서비스를 처음 한 번 호출한 뒤 최대 두 번 재시도한다. 주문 서비스도 호출될 때마다 재고 서버에 같은 정책을 적용한다. 양쪽 모두 한도를 소진하면 재고 서버에 도착할 수 있는 요청은 **3 × 3 = 9건**이다.

아홉 건은 호출 수의 상한이다. 재고가 몇 번 줄어들지는 재고 서버가 이 요청들을 같은 작업으로 알아보는지에 달려 있다. 두 문제는 따로 시험해야 한다.

## 시간을 다 쓰기 전에 호출을 멈추는 법

예를 들어 고객 요청의 전체 제한 시간이 1초이고 앞 단계에서 700밀리초를 썼다고 하자. 응답을 돌려줄 시간으로 100밀리초를 남기면 재고 호출과 재시도 대기에 쓸 수 있는 시간은 200밀리초다. 150밀리초를 기다렸다가 100밀리초가 필요한 호출을 다시 시작하면 이미 예산을 넘는다.

하위 서비스에 남은 시간을 전달하고 재시도를 맡을 계층을 정한다. 재고 조회만 다시 하면 되는 경우라면 주문 생성 전체를 반복할 이유가 없다. 이미 재고 변경을 요청했다면 시간이 끝나도 상대가 작업을 마칠 수 있으므로 결과를 조회할 식별자를 남긴다.

운영에서는 같은 기간의 재고 호출 수를 최초 주문 요청 수로 나눠 본다. 주문당 상품 수가 비슷한데도 비율과 대기가 함께 늘면 호출 기록에서 자동 재시도와 복구 작업이 얼마나 겹쳤는지 확인한다.

## 재고가 줄어든 직후 응답이 사라졌다면

주문 서비스에는 시간 초과만 보인다. 재고 서버에는 이미 차감 기록이 있을 수 있다. 주문과 발행할 이벤트를 같은 트랜잭션에 저장해도 외부 서버의 차감까지 함께 되돌릴 수는 없다.

재고 서버가 주문별 차감 작업 ID를 받아 다음 규칙으로 처리한다고 가정하자. 한 주문에 여러 차감이 가능하면 각 차감에 별도 ID가 필요하다.

| 같은 작업 ID로 확인한 상태 | 재고 서버의 처리 |
| --- | --- |
| 기록 없음 | 한 작업자만 처리 권한을 얻도록 원자적으로 등록한다. |
| 같은 내용으로 진행 중 | 진행 상태와 조회 위치를 반환한다. |
| 이미 완료 | 저장한 결과를 다시 반환한다. |
| 다른 상품이나 수량 | 충돌을 알리고 차감하지 않는다. |

차감과 완료 표시 사이에서 프로세스가 멈출 수도 있다. 두 기록을 한 트랜잭션에 묶을 수 없다면 진행 중이라는 표시만 보고 다시 차감하지 않는다. 먼저 실제 재고 변동 내역과 대조한다. 중복 판별 기록은 늦게 도착하는 메시지와 수동 재처리 기간까지 고려해 보관한다.

## 재고 10개로 중복 차감을 재현한다

다음 코드는 Python 3 표준 라이브러리만 사용한다. 재고 서버 역할을 하는 SQLite에 차감 기록과 잔량을 함께 저장한다. 첫 호출에서는 커밋을 끝낸 뒤에만 예외를 발생시킨다. 호출자는 응답을 잃었지만 서버 쪽 데이터는 남은 상황이다.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript('''
CREATE TABLE stock (qty INTEGER NOT NULL);
INSERT INTO stock VALUES (10);
CREATE TABLE debit (op TEXT PRIMARY KEY, qty INTEGER NOT NULL);
''')

def reserve(op, qty, lose_reply=False):
    if qty <= 0:
        raise ValueError("invalid quantity")
    with db:
        result = db.execute(
            "INSERT OR IGNORE INTO debit VALUES (?, ?)", (op, qty)
        )
        if result.rowcount == 1:
            changed = db.execute(
                "UPDATE stock SET qty = qty - ? WHERE qty >= ?", (qty, qty)
            )
            if changed.rowcount != 1:
                raise ValueError("insufficient stock")
        elif db.execute("SELECT qty FROM debit WHERE op=?", (op,)).fetchone() != (qty,):
            raise ValueError("conflicting request")
    if lose_reply:
        raise TimeoutError()

try:
    reserve("A", 2, lose_reply=True)
except TimeoutError:
    reserve("A", 2)

print(db.execute("SELECT qty FROM stock").fetchone()[0])
```

결과는 8이다. 두 번째 호출의 ID만 B로 바꾸면 6이 된다. 서버에는 각각 유효한 두 작업으로 보이기 때문이다. 반대로 ID는 A로 유지하고 두 번째 수량만 3으로 바꾸면 충돌 예외가 발생한다.

이 예제는 한 상품과 한 연결에서 순차 처리한다. 첫 요청이 아직 진행 중일 때의 잠금 대기, 서버 재시작 뒤의 복구, 여러 저장소에 걸친 처리는 검증하지 않는다. 특히 수동 도구가 새 ID를 발급하는지는 이 함수만 시험해서는 알 수 없다.

## 자동 재시도와 수동 재처리를 같은 시험에 넣는다

시험 환경에서 차감 직후 응답만 끊는다. 자동 재시도가 끝난 뒤 당직자용 도구로 같은 이벤트를 다시 넣는다. 두 경로에서 작업 ID가 유지됐는지 확인하고 최종 재고, 차감 내역, 주문 상태와 발행 이벤트를 맞춰 본다.

호출이 여러 번이어도 차감은 한 번이어야 한다. 반대로 차감이 한 번이어도 호출이 계속 늘어난다면 중복 방지는 작동했지만 재시도 정책은 여전히 장애 중 부하를 키울 수 있다.
