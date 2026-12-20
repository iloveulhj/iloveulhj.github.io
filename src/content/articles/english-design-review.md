---
title: 영어 설계 리뷰에서 전제와 반대 의견을 꺼내는 순서
description: 질문을 예시 요청으로 좁힌다. 우려에서 합의로 넘어간다.
date: 2026-12-21
category: 엔지니어링 커뮤니케이션
tags: [영어, 설계리뷰]
section: knowledge
---

동료가 “캐시를 더 오래 유지하자”고 제안했다. 반대부터 꺼내면 성능과 정합성 중 무엇을 논의하고 있는지 엇갈리기 쉽다. 먼저 같은 요청 경로를 보고 있는지 확인한다.

## 질문을 예시 요청으로 좁힌다

“If I understand correctly, the new TTL applies only to product descriptions. Is that right?” 적용 범위를 되짚은 뒤 “Could you walk me through a price update?”라고 물으면 가격 변경 한 건을 따라가며 전제를 확인할 수 있다. 동료의 설명에서 배운 점을 구체적으로 인정하면 반대 의견도 어느 부분에 한정되는지 드러난다.

## 우려에서 합의로 넘어간다

“There’s a risk that checkout will show yesterday’s price.”처럼 고객에게 보일 결과를 말한다. 이어 “One option is to cache descriptions separately. Could you check whether the fields share a cache key?”라고 제안과 요청을 구분한다. 끝에는 “Let’s agree on a freshness target before we change the TTL.”이라고 합의할 기준을 적는다. 회의록에 남길 것은 막연한 동의보다 다음 결정을 가능하게 할 답이다.

## 회의의 목적에 따라 표현을 고른다

| 하는 일 | 영어 예문 | 뒤에 확인할 것 |
| --- | --- | --- |
| 범위를 되짚기 | “When you say rollout, do you mean all customers or the pilot group?” | 지칭 대상과 승인 범위 |
| 전제를 시험하기 | “Is it safe to assume that the old client ignores the new field?” | 실제 구형 클라이언트의 동작 |
| 관찰을 제시하기 | “I noticed that most retries happen after the first timeout.” | 같은 표본을 보고 있는지 |
| 반대 관점 붙이기 | “I see your point, but the extra lookup changes the latency budget.” | 선택을 바꿀 지연 기준 |
| 상충 관계 밝히기 | “The trade-off is lower database load and slower cache invalidation.” | 누가 어느 비용을 부담하는지 |
| 근거를 요청하기 | “I'd like your input on how this changes the recovery path.” | 검토할 범위와 필요한 시점 |
| 시험 먼저 제안하기 | “Before we commit to regional failover, let's test it with one tenant.” | 이번 실험의 종료 조건 |
| 순서를 합의하기 | “Let's prioritize rollback tests over dashboard changes.” | 먼저 끝낼 일과 보류할 일 |
| 범위를 닫기 | “We can ship the read path now and leave write routing for later.” | 이번 출시에서 제외할 일 |
| 조건부 동의하기 | “That works for me, as long as retries use the same request ID.” | 조건을 누가 어떤 테스트로 확인하는지 |
| 결정을 설명하기 | “We chose a pilot because we still lack peak-load data.” | 재검토 시점이나 새 정보 |

회의 중 세부 쟁점을 따로 논의하자고 할 때는 참석자와 결과를 받을 시점을 정한다. “Let’s take the schema details offline. Can we bring a recommendation back tomorrow?”라고 하면 의제를 잠시 떼어 내면서도 결정이 사라지지 않는다.
