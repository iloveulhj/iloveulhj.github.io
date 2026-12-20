---
title: 영어 상태 업데이트에 다음 판단 시점을 남기는 법
description: 확인한 사실과 남은 질문을 나눈다. 담당자와 알림 조건을 명시한다.
date: 2026-12-21
category: 엔지니어링 커뮤니케이션
tags: [영어, 인수인계]
section: knowledge
---

“Still investigating”은 조사 중이라는 사실만 전달한다. 다음 담당자가 알아야 할 내용은 지금 조치할 수 있는 범위와 다음 증거가 나올 시점이다.

## 확인한 사실과 남은 질문을 나눈다

“I’ve checked the primary region, but I still need to verify the replica.” 완료한 범위가 분명하면 상대가 같은 점검을 반복할 가능성이 줄어든다. 유력한 원인이 있어도 “We don’t have enough data to rule out replication lag yet.”처럼 아직 배제할 수 없는 설명을 붙인다.

## 담당자와 알림 조건을 명시한다

“I’ll handle the replay while you check the failed orders. Could you give me a heads-up if the count goes up?” 역할과 알림 조건을 한 번에 정한다. “I’ll have an update ready by 15:00 UTC.”는 다음 보고 시각에 대한 약속이다. 복구 시각을 예측할 근거가 부족할 때에도 이런 약속은 지킬 수 있다.

## 상태에 맞춰 문장을 바꾼다

| 상황 | 영어 예문 |
| --- | --- |
| 정상 진행 | “We're on track to finish the pilot today. Two tenants have passed verification.” |
| 예상보다 늦음 | “Verification is taking longer than expected. We're still waiting on the replay logs.” |
| 진행 차단 | “We're blocked by the missing export. Could you help me get it from the data team?” |
| 잠정 원인 | “My best guess is that the replica is behind. Can we rule out a client-side cache?” |
| 임시 조치 | “For now, let's pause the replay. The next step is to compare the two checkpoints.” |
| 위험 공유 | “The main risk is that another replay will duplicate the notification.” |
| 책임 이관 | “I'll hand over the replay to Maya once the queue is drained. Who's responsible for monitoring after that?” |
| 후속 확인 | “I'll follow up on the failed orders by 15:00 UTC. I'll update the runbook to reflect what we learn.” |

진행률을 말할 때는 완료한 작업이나 남은 관찰을 함께 제시한다. “We're aiming to finish by Friday”는 목표를 나타내고 “I'll have the report ready by Friday”는 담당자가 지킬 약속을 나타낸다. 같은 날짜를 사용해도 듣는 사람이 내릴 판단은 다르다.
