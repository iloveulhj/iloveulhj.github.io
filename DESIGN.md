# Engineering Notes 디자인 선택안

[브라우저 비교 화면](prototype/index.html)에서 같은 예시 글을 두고 상단의 콘셉트와 테마를 전환한다. 예시 글은 프로토타입 전용이다.

|콘셉트|독서 흐름과 장점|단점|적합한 운영 방식|
|---|---|---|---|
|Minimal Blog|단일 열에서 제목과 요약을 빠르게 훑는다. 발행 부담이 작다.|글이 쌓이면 오래된 자료의 발견이 필터에 의존한다.|짧은 설계 회고를 자주 발행|
|Knowledge Base|데스크톱의 고정된 위치에 메뉴를 두고 두 열의 카드를 비교한다.|분류를 지속적으로 관리해야 하며 좁은 화면에서 비교 효과가 줄어든다.|기술 주제를 장기간 갱신|
|Editorial Journal|세리프 제목과 큰 첫 기사로 집중해서 읽을 글을 제시한다.|대표 글 선정이 필요하고 한 화면에서 훑을 수 있는 글이 적다.|긴 분석과 연구 결과를 선별 발행|

지식을 축적하고 나중에 다시 찾아보는 일이 우선이라면 Knowledge Base를 권한다. 선택 전 같은 제목 찾기, 모바일에서 글 읽기, 관련 글로 이동하기를 세 안에서 비교한다.

## 정보 구조와 주요 화면 와이어프레임

각 행은 화면 위에서 아래로 읽는 순서다. 공통 탐색에서 각 섹션으로 바로 이동하며, Article Detail은 목록과 관련 글에서 진입한다.

|화면|영역 배치|다음 행동|
|---|---|---|
|Home|사이트 제목 → 최근 글 또는 대표 글 → 목록|글 열기|
|Articles|페이지 제목 → 전문 검색·카테고리·태그 → 결과|필터 조정 또는 상세 이동|
|Article Detail|목록 링크 → 분류 → 제목·요약 → 목차 → 본문·코드·다이어그램 → 관련 글|절 이동 또는 이어 읽기|
|Knowledge Base|주제 탐색 → 주제별 노트 → 상세|설계 원리 조회|
|Engineering Radar|평가 단계 → 기술 → 선정 근거|기술 선택 이력 검토|
|Engineering Lab|실험 목록 → 가설 → 환경·측정 방법 → 결과|실험 재현|
|Engineering Journey|연도 → 사건 → 당시의 판단과 회고|결정의 배경 확인|
|About|소개 → 관심 분야 → 작성자 링크|작성자 파악|

## 디자인 시스템

- Minimal은 종이색 #FAFAF7과 녹색 #246449, Atlas는 청회색 #F0F5FA와 파랑 #245987, Journal은 크림색 #FBF3E8과 적갈색 #963F29를 사용한다.
- 다크 테마는 배경 #172121, 본문 #F6F3E9, 링크 #A6DCCA. 기본값은 시스템 테마이며 수동 전환을 제공한다.
- 한영 본문은 시스템 산세리프 16px, 줄높이 1.65, 최대 68자 폭. Journal 제목은 Georgia와 시스템 세리프, 코드는 고정폭으로 구분한다.
- 화면 최대 폭 1240px. 메뉴 간격 16px, 카드 안쪽 20–30px, 섹션 간격 32px. 700px 이하에서는 메뉴를 줄바꿈하고 모든 콘텐츠를 한 열로 읽는다.
- 링크의 키보드 초점을 외곽선으로 표시한다. 코드의 가로 스크롤은 블록 내부로 제한한다. 본 구현의 다이어그램에는 텍스트 설명을 함께 제공한다.

## 선택 이후 구현 범위

Astro 콘텐츠 컬렉션과 TypeScript로 Markdown/MDX의 언어, 주제, 태그, 관련 글을 검증한다. Tailwind CSS로 선택안의 토큰을 옮긴다. 본문과 제목을 포함하는 정적 검색 인덱스를 빌드하고, MDX 다이어그램은 빌드 시 렌더링한다. GitHub Actions에서 Astro 빌드와 Playwright의 모바일·키보드·탐색 검사를 거쳐 GitHub Pages에 배포한다. 현재 검색은 예시 데이터에만 적용된다.

## 화면 캡처

|안|데스크톱|모바일|
|---|---|---|
|Minimal|[보기](prototype/captures/minimal-desktop.png)|[보기](prototype/captures/minimal-mobile.png)|
|Knowledge Base|[보기](prototype/captures/atlas-desktop.png)|[보기](prototype/captures/atlas-mobile.png)|
|Editorial|[보기](prototype/captures/journal-desktop.png)|[보기](prototype/captures/journal-mobile.png)|
