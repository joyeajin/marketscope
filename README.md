# MarketScope

가상 OHLCV 데이터를 사용한 금융 데이터 분석 대시보드입니다.
실제 시세, 예측, 매매 추천은 제공하지 않습니다.

[Live Demo](https://marketscope-alpha-liard.vercel.app/)

![dashboard](./docs/dashboard.png)

## Features

- 캔들 차트, 거래량 히스토그램, 이동평균선(SMA)
- 크로스헤어 범례 (마우스 위치의 OHLCV)
- 기간 전환 (1D / 1W / 1M / 3M)
- 차트 설정 (색상, MA 기간, 표시 여부) 및 localStorage 저장
- 가상 실시간 갱신 (1초 틱, series.update 사용)
- 자산 검색 / 선택, 자산 상세 화면
- 로딩 / 에러 / 빈 상태 처리
- 핵심 로직 단위 테스트 20개 (Vitest): 지표 계산, 포맷터, 통계, 저장소 복원

## Tech Stack

Vue 3, TypeScript, Pinia, Vue Router, Lightweight Charts v5, SCSS, Vite

## Project Structure

```
src
├── App.vue
├── assets
├── components
│   ├── chart
│   │   ├── ChartLegend.vue
│   │   ├── ChartPanel.vue
│   │   ├── ChartSettingsPanel.vue
│   │   ├── ChartToolbar.vue
│   │   └── MarketChart.vue
│   └── market
│       ├── AssetList.vue
│       ├── AssetListItem.vue
│       ├── AssetStats.vue
│       └── AssetSummary.vue
├── composables
│   ├── useLiveUpdate.ts
│   ├── useMarketChart.ts
│   └── useMarketData.ts
├── main.ts
├── mocks
│   └── marketData.ts
├── router
│   └── index.ts
├── services
│   └── marketApi.ts
├── stores
│   ├── chartStore.ts
│   └── marketStore.ts
├── styles
│   └── main.scss
├── types
│   ├── chart.ts
│   └── market.ts
├── utils
│   ├── formatters.ts
│   ├── getCssVariableValue.ts
│   ├── indicators.ts
│   ├── stats.ts
│   └── storage.ts
└── views
    ├── AssetDetailView.vue
    └── DashboardView.vue
```

- `mocks`: 가상 데이터와 생성 로직
- `services`: API 계층 (현재는 목 데이터를 비동기로 반환)
- `stores`: Pinia 스토어

## Technical Decisions

### 1. 차트 로직을 composable(`useMarketChart`)로 분리

Lightweight Charts는 DOM 컨테이너에 직접 그리는 명령형 라이브러리라서 컴포넌트 안에 생성·옵션·데이터 반영·정리 코드를 모두 넣으면 템플릿과 섞여 읽기 어렵습니다. 그래서 차트 생성과 시리즈 관리, 데이터 변환, 크로스헤어 구독, `chart.remove()` 정리를 `useMarketChart`로 모았습니다. `MarketChart.vue`는 props를 넘기고 결과(`hovered`)만 받는 얇은 컴포넌트가 되었고 대시보드와 상세 화면에서 같은 차트를 재사용할 수 있습니다. 컴포넌트가 사라질 때 구독 해제와 `chart.remove()`를 보장해 메모리 누수도 막았습니다.

### 2. 틱 갱신에 `setData` 대신 `update` 사용

가상 실시간 갱신은 1초마다 마지막 캔들만 바뀝니다. 매번 `setData`로 전체를 다시 넣으면 불필요한 연산이 생기고 `fitContent()`가 함께 호출되어 사용자가 확대·스크롤한 상태가 초기화됩니다. 그래서 마지막 캔들만 바뀐 경우(첫 캔들 객체가 같고 길이가 같거나 1개 증가)는 `series.update()`로 반영하고 자산이나 기간이 바뀐 경우에만 `setData`로 전체를 다시 그립니다. 거래량과 이동평균선도 같은 방식으로 마지막 점만 갱신합니다.

### 3. 오래된 응답이 덮어쓰지 않도록 요청 번호로 방어

자산을 빠르게 바꾸면 이전 요청의 응답이 나중에 도착해 다른 자산의 차트가 화면에 남을 수 있습니다. 요청마다 증가하는 번호를 발급하고 응답이 왔을 때 현재 번호와 다르면 결과를 버리도록 했습니다. 로딩 상태도 마지막 요청만 끌 수 있게 같은 조건을 적용했습니다.

### 4. 가상 데이터를 쓴 이유와 한계

실제 시세 데이터는 이용 약관과 재배포 제한이 있고 투자 판단으로 오해될 여지가 있습니다. 이 프로젝트의 목적은 데이터 시각화 UI와 상태 관리 구현을 보여주는 것이라 직접 만든 가상 OHLCV 데이터를 사용했습니다. 한계도 분명합니다. 가격은 랜덤 워크로 생성되어 실제 시장의 변동성, 거래량과 가격의 관계, 갭 같은 특성을 반영하지 않습니다. 따라서 이 데이터로 얻은 어떤 수치도 분석이나 예측으로 해석할 수 없고 화면에도 가상 데이터임을 명시했습니다.

### 5. 저장된 설정의 안전한 복원

차트 설정과 선택한 기간은 localStorage에 저장되는데 저장된 값은 신뢰할 수 없습니다. 값이 직접 수정되어 JSON이 깨졌거나 앱 업데이트로 설정 필드가 새로 추가되었거나 지원하지 않는 기간 값이 들어 있을 수 있습니다. 이를 세 가지로 막았습니다.

- 읽기·쓰기를 `try/catch`로 감싼 `storage` 유틸로 분리해 JSON 파싱 실패나 저장 공간 접근 차단 때도 앱이 멈추지 않고 기본값으로 시작합니다.
- 복원할 때 `DEFAULT_CHART_SETTINGS` 위에 저장된 값을 덮어쓰는 방식으로 병합해 이전 버전에서 저장된 값에 새 필드가 없어도 기본값으로 채워집니다.
- 저장된 기간이 현재 지원하는 목록(`CHART_INTERVALS`)에 있을 때만 사용하고 아니면 `1M`으로 되돌립니다.

설정이 바뀔 때마다 `watch`로 저장하며 초기화 버튼은 기본값으로 되돌린 뒤 같은 경로로 저장됩니다.
타입 검증은 하지 않는다는 한계가 있습니다. 이를 보강하기 위해 스키마 검증 도입을 고려할 수 있습니다.

## Run

```bash
npm install
npm run dev
npm run build
npm run test:run
```
