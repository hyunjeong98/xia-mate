# XIA Mate

친구들과 함께하는 공연 관람 기록 사이트

## 소개

XIA Mate는 공연을 함께 보는 팬들이 관람 일정을 공유하고 기록할 수 있는 웹 앱입니다.

## 주요 기능

- **캘린더** — 공연 일정을 월별 캘린더로 확인. 누가 어느 날 공연을 보는지 아바타로 표시
- **내 관극 필터** — 내 일정이 있는 날만 필터링해서 보기
- **공연 관리** — 공연 등록/수정/삭제, 공연별 색상 뱃지 설정
- **스케줄 관리** — 회차별 날짜·시간·캐스팅 업로드 및 관리
- **내 관람 내역** — 내가 본 공연을 공연별로 그룹핑해서 조회, 등록/삭제
- **통계** — 관람 횟수 등 통계 확인
- **닉네임 설정** — 첫 로그인 시 닉네임 설정
- **관리자** — 어드민 전용 출석 관리 페이지

## 기술 스택

- **Frontend** — Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend/DB** — Firebase (Firestore, Authentication)
- **AI** — Google Generative AI

## 로컬 실행

```bash
cd app
cp env.local.example .env.local  # Firebase 환경변수 설정
npm install
npm run dev
```

`http://localhost:3000` 에서 확인

## 환경변수

`.env.local`에 Firebase 프로젝트 설정값을 입력하세요. `env.local.example` 참고.

## 디렉토리 구조

```
app/
├── src/
│   ├── app/              # Next.js 페이지 라우트
│   │   ├── login/
│   │   ├── manage-schedule/
│   │   ├── my-history/
│   │   ├── my-page/
│   │   ├── register-performance/
│   │   ├── stats/
│   │   └── admin-attendance/
│   ├── components/       # 공통 컴포넌트 (Calendar, Sidebar)
│   ├── hooks/            # 커스텀 훅
│   ├── lib/              # Firebase 초기화 등
│   └── providers/        # AuthProvider
firebase/                 # Firebase 설정 (rules 등)
```
