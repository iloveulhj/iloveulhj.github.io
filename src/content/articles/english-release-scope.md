---
title: “이번 출시에 어디까지 넣을까요?”를 영어로 합의하는 법
description: 배포를 앞둔 회의에서 제안, 조건부 동의, 보류와 후속 결정을 한 대화로 이어 본다.
date: 2026-12-21
category: 엔지니어링 커뮤니케이션
tags: [영어, 우선순위, 배포]
---

검색 서비스의 새 인덱스가 준비됐다. 읽기 경로는 검증했지만 쓰기 경로의 복구 시험이 남았다. 모두 금요일 출시에는 동의한다. 다만 한 사람은 읽기만, 다른 사람은 쓰기까지 생각하고 있다. 이때는 찬반을 묻기 전에 이번 결정의 범위를 좁혀야 한다.

## 목적과 선택지를 먼저 말한다

> The goal is to speed up search without changing how we write to the index. What we need to figure out is whether we can switch reads independently.

첫 문장은 목표와 지켜야 할 조건을 함께 붙인다. 두 번째 문장은 오늘 풀 문제를 하나로 좁힌다. 동료가 일정 문제를 제기한다면 다음처럼 제안할 수 있다.

> Would you be open to a read-only rollout? We can switch reads now and leave writes for the next release.

여기서 상대가 “It depends”라고 답하면 무엇이 결정을 바꿀지 묻는다. “That depends on whether we can restore the old route in time”이라는 답을 얻었다면 복구 시간의 상한을 합의할 차례다.

## 우선순위와 보류의 의미를 구분한다

“Let’s prioritize rollback testing over dashboard work”라고 하면 두 작업의 순서를 정할 수 있다. 대시보드 변경을 이번 일정에서 완전히 빼려면 “Let’s keep dashboard changes out of scope for Friday”라고 말한다. 다음처럼 재개 조건을 붙이면 보류한 작업이 돌아올 시점도 분명해진다.

> Let’s hold off on switching writes until the recovery test passes. The sooner we run it, the sooner we can set a date.

대안의 비용을 설명할 때는 “I’d rather spend another day on the recovery test than keep both paths running indefinitely”처럼 두 선택이 각각 요구하는 부담을 드러낸다.

## 마지막에 누가 무엇을 남길지 정한다

> Just so we’re aligned, we’ll switch reads on Friday if the rollback test passes. I’ll update the release plan to reflect that. Could you let me know when the results are in?

이 대화에는 날짜, 범위, 전제, 문서 담당자, 결과를 기다리는 사람이 모두 들어 있다. 처음의 “금요일 출시”와 비교해 보면, 시험이 실패했을 때도 어느 결정부터 다시 열어야 할지 알 수 있다.
