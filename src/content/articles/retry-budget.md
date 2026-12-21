---
title: "재고가 줄었는데 응답이 없으면 다시 주문해도 될까"
description: "재시도가 하위 요청을 늘리는 과정과 SQLite로 중복 차감을 재현하는 방법을 설명한다."
date: 2026-12-21
category: 분산 시스템
tags: [API, 멱등성, 복구]
section: knowledge
---

재고가 10개인 상품을 두 개 예약했다. 서버는 잔량을 8로 기록했는데 주문 서비스가 응답을 받기 전에 연결이 끊겼다. 주문 서비스에서 보이는 것은 시간 초과 하나다. 여기서 같은 예약을 다시 보낼 때 재고가 8로 남을지 6으로 줄지는 실패가 발생한 위치보다 **두 호출이 같은 예약으로 식별되는지**에 달려 있다.

## 같은 주문도 다시 보내는 층이 늘면 요청 수가 달라진다

게이트웨이가 주문 서비스를 최대 세 번 호출하고, 주문 서비스가 매번 재고 서버를 최대 세 번 호출한다면 한 클릭에서 하위 요청이 최대 아홉 건까지 생긴다. 이 계산은 두 계층이 모두 재시도 한도를 소진할 때의 상한이다. 고객에게 응답할 시간이 300ms 남았는데 응답 전송을 위해 100ms를 확보해야 한다면, 하위에서 대기와 호출에 쓸 수 있는 시간은 200ms다. 150ms를 기다린 뒤 100ms가 필요한 호출을 시작하면 이미 그 한도를 넘는다.

재고 서버가 읽기만 했다면 하위 조회를 반복하는 비용으로 끝날 수 있다. 예약처럼 상태를 바꾼 경우에는 먼저 작업의 결과를 알아낼 방법이 필요하다. 호출자에게 작업 ID를 받는 설계에서는 같은 장바구니로 별개 주문을 낸 경우와, 첫 주문 결과를 받지 못해 같은 주문을 다시 보낸 경우를 구분할 수 있다. 같은 ID에 다른 상품이나 수량이 들어오면 충돌로 다룬다. [AWS Builders’ Library의 멱등 API 설계](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

## 응답이 없어진 위치를 옮겨 본다

아래 Python 3 예제에서는 재고 차감과 처리 기록을 같은 SQLite 트랜잭션에 넣고, 커밋이 끝난 뒤 응답만 잃게 한다. 별도 패키지는 필요하지 않다.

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

같은 ID로 재요청하면 잔량은 8이다. 두 번째 호출의 ID만 B로 바꾸면 6이 된다. 같은 ID에서 수량만 3으로 바꾸면 충돌 예외가 발생한다. 예제는 한 연결의 순차 처리다. 경쟁하는 요청이나 프로세스 재시작 후 외부 서비스와 상태가 갈라지는 경우에는 별도로 검증해야 한다.

주문 레코드와 발행 이벤트를 한 트랜잭션에 써도 외부 서버의 재고 차감까지 포함되지는 않는다. 실제 시험에서는 자동 재시도와 당직자의 수동 재처리를 모두 실행해, 각 경로가 원래 차감 작업 ID를 전달하는지 확인한다. 호출 수만 늘고 차감은 한 번이라면 중복 방지는 동작했어도 복구 중 부하가 커진다. 차감도 두 번이라면 먼저 작업 ID를 잃은 경로부터 찾는다.
