# Guilty-Free

AI가 소비를 직접 판결하는 소비 합리화 MVP 프로토타입입니다. 사용자가 학식 먹기, 만보 걷기, 배달 참기처럼 실제 절약·건강 행동을 기록하면 Guilt-Free Score가 쌓이고, 기준을 넘었을 때만 "이 결제는 무죄" 영수증을 발급합니다.

이 프로젝트는 실제 금융 API를 연결하지 않은 모바일 웹앱 데모입니다. 마이데이터, 결제 차단, HealthKit, LLM 판정은 mock data와 localStorage, rule-based judge engine으로 대체해 핵심 UX를 빠르게 시연합니다.

## Concept

> 내 지갑을 감시하는 킹받는 AI 판사.
> 핑계는 그만, 데이터로 증명하는 뻔뻔한 소비 면죄부.

Guilty-Free는 절약을 강요하는 가계부도, 무지성 구매를 부추기는 커머스도 아닙니다. 소비 욕구와 죄책감 사이에서 흔들리는 사용자가 "내가 충분히 노력했는가"를 데이터로 확인하고, 노력한 만큼 당당하게 소비하도록 설계된 서비스입니다.

핵심 정서는 유쾌함, 강제성, 뻔뻔함입니다. 점수가 부족하면 AI가 결제 버튼 앞을 막고, 점수가 충분하면 화려한 무죄 영수증으로 소비를 승인합니다.

## Problem

대학생과 사회초년생은 고정 지출을 제외하면 자유롭게 쓸 수 있는 돈이 적지만, 취미와 자기 보상 욕구는 계속 발생합니다. 기존 지출 관리 앱은 절약 금액을 보여주는 데 집중해 소비 후 죄책감까지 해결하지 못합니다.

Guilty-Free가 해결하려는 문제는 다음과 같습니다.

- "학식 먹었으니까 카페는 괜찮지" 같은 자기 합리화가 머릿속에만 남음
- 무지출 챌린지와 갓생 문화가 오히려 강박과 피로를 만듦
- 합리적인 소비까지 검열하다가 기회를 놓침
- 절약 행동과 소비 허용 사이에 명확한 연결고리가 없음

## Core Loop

```text
절약·건강 행동 기록
        ↓
Guilt-Free Score 적립
        ↓
AI 판정 요청
        ↓
승인: 무죄 영수증 발급
보류: 빨간 경고 overlay와 추가 미션 제시
        ↓
소비 히스토리와 패턴 진단으로 다음 행동 추천
```

## Implemented Features

- **AI 합리화 판결**: 사용자의 현재 점수와 소비 목표별 필요 점수를 비교해 승인 또는 보류 판정
- **팩폭형 보류 overlay**: 기준 미달 시 화면을 덮는 심사 UI, 부족 점수, 필요한 행동, 대체 미션 표시
- **행동 기록**: 학식 먹기, 배달 참기, 만보 걷기, 카페/편의점 지출 줄이기, 공부/과제 완료 기록
- **Guilt-Free Receipt**: 승인 스탬프, 소비 금액, 승인 근거, 등급, case number, 공유 카드 복사 toast
- **위시리스트 승인 요청**: 게임 스킨, 카페, 콘서트 굿즈 등 소비 목표별 승인 기준 표시
- **소비 패턴 진단**: mock transaction feed를 분석해 카페·배달·편의점 반복 지출 감지
- **대체 미션 추천**: 점수가 부족한 소비에 대해 즉시 수행 가능한 행동 미션 생성
- **localStorage 저장**: 행동 기록, 승인 히스토리, 거래 진단 결과 유지
- **모바일 앱형 UI**: 데스크톱에서는 모바일 shell, 모바일에서는 full-screen 앱처럼 동작

## Demo Scenario

1. 홈에서 낮은 Guilt-Free Score와 AI 심사관의 상태 코멘트를 확인합니다.
2. 위시리스트에서 `게임 스킨 35,000원` 승인 요청을 누릅니다.
3. 점수가 부족하면 AI가 승인 기준 미충족 overlay로 결제를 막고 필요한 미션을 제시합니다.
4. 행동 탭에서 `학식 먹음`, `만보 걸음`, `배달 참음` 같은 행동을 기록합니다.
5. 다시 승인 요청을 누르면 AI가 소비를 승인하고 Guilt-Free Receipt를 발급합니다.
6. 소비 진단 탭에서 mock 거래 내역을 분석하고 다음 절약 미션을 확인합니다.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react
- Three.js
- localStorage

## Project Structure

```text
src/app                Next.js app router entry
src/components         모바일 앱 화면, 카드, overlay, receipt UI
src/components/ui      재사용 UI 컴포넌트
src/data               데모 seed data
src/lib                app store, formatter, utility
src/services           judge engine과 거래 진단 로직
src/types              앱 전역 타입
scripts                judge engine 검증 스크립트
public/models          3D 마스코트 모델 asset
```

## 프로젝트 실행 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속합니다. 데스크톱에서는 어두운 배경 중앙에 모바일 앱 shell로 표시되고, 모바일 폭에서는 full-screen 앱처럼 동작합니다.

### 3. 프로덕션 빌드 확인

```bash
npm run build
npm run start
```

빌드 후 실행한 경우에도 기본 접속 주소는 [http://localhost:3000](http://localhost:3000)입니다.

## Validation

```bash
npm run verify
npm run build
```

`npm run verify`는 `src/services/judgeEngine.ts`의 핵심 판정 함수가 승인, 보류, 거래 진단 결과를 올바르게 반환하는지 확인합니다.

## MVP Boundaries

현재 프로토타입에서 mock 처리한 영역입니다.

- 오픈뱅킹/마이데이터 거래 조회
- 실제 결제 차단 및 승인 API
- HealthKit 또는 스마트폰 걸음 수 인증
- LLM 기반 개인화 멘트 생성
- 실제 공유 API
- 서버 저장소와 사용자 인증

## Future Roadmap

- 마이데이터 또는 카드 거래 내역 연동
- HealthKit/Google Fit 기반 행동 인증
- LLM 기반 B급 AI 판사 페르소나 생성
- 사용자별 절약 목표와 소비 성향 설정
- AI 딜, 순간 네고, 돌발 미션
- 면죄부 영수증 공유 커뮤니티
- 목표 달성형 선불 금고와 결제 승인 인터셉트
- 제휴 할인, 무죄 전용 딜 페이지, 캐시백 실험

## Product Direction

Guilty-Free의 목표는 사용자를 무조건 아끼게 만드는 것이 아니라, 실제 노력한 만큼 죄책감 없이 소비할 근거를 제공하는 것입니다. 절약 행동이 먼저 쌓이고, 그 이후에만 소비 허용이 열리는 구조를 통해 건강한 소비 습관과 도파민 있는 보상 경험을 동시에 만듭니다.
