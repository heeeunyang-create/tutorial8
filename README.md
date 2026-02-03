# GitHub Actions CI/CD - TypeScript + ESLint + Build

TypeScript 컴파일, ESLint 린팅, 자동 테스트를 포함한 확장된 CI/CD 파이프라인입니다.

## 🔄 워크플로 구조

```
┌─────────────────────────────────────┐
│  Push/PR 트리거                      │
└─────────────────────────────────────┘
                │
        ┌───────┴───────┐
        │               │
        ▼               ▼
┌──────────────┐ ┌──────────────┐
│  린팅 (Lint) │ │  테스트 (Test) │  ← 병렬 실행
│  ESLint      │ │  Jest         │
└──────────────┘ └──────────────┘
        │               │
        └───────┬───────┘
                ▼
        ┌──────────────┐
        │ 빌드 (Build) │  ← 테스트 통과 후 실행
        │ TypeScript   │
        └──────────────┘
```

## 📋 워크플로 상세

### Job 1: Lint (병렬 실행)
- **목적**: 코드 품질 및 스타일 검사
- **도구**: ESLint + TypeScript ESLint
- **실행**: `npm run lint`
- **병렬**: Test job과 동시 실행

### Job 2: Test (병렬 실행)
- **목적**: 단위 테스트 및 커버리지
- **도구**: Jest + ts-jest
- **Node 버전**: 18.x, 20.x (Matrix)
- **커버리지**: Codecov + GitHub Artifacts
- **병렬**: Lint job과 동시 실행

### Job 3: Build (순차 실행)
- **목적**: TypeScript 컴파일
- **도구**: TypeScript Compiler (tsc)
- **실행 조건**: Lint와 Test 모두 통과
- **출력**: `dist/` 디렉토리
- **아티팩트**: 30일간 보관

## 🚀 로컬 개발

### 설치
```bash
npm install
```

### 개발 명령어
```bash
# TypeScript 빌드
npm run build

# TypeScript watch 모드
npm run build:watch

# ESLint 실행
npm run lint

# ESLint 자동 수정
npm run lint:fix

# 테스트 실행
npm test

# 커버리지 포함 테스트
npm run test:coverage

# 테스트 watch 모드
npm run test:watch

# 빌드 및 커버리지 정리
npm run clean
```

## 📁 프로젝트 구조

```
tutorial8/
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions 워크플로
├── src/
│   ├── calculator.ts           # TypeScript 소스
│   ├── calculator.test.ts      # Jest 테스트
│   └── index.ts                # 진입점
├── dist/                       # 빌드 출력 (gitignore)
├── coverage/                   # 커버리지 리포트 (gitignore)
├── .eslintrc.js               # ESLint 설정
├── tsconfig.json              # TypeScript 설정
├── jest.config.js             # Jest 설정
├── package.json               # 프로젝트 설정
└── .gitignore                 # Git ignore 파일
```

## ⚙️ 설정 파일

### TypeScript (tsconfig.json)
- **Target**: ES2020
- **Module**: CommonJS
- **Strict Mode**: 활성화
- **Source Maps**: 생성
- **Declaration Files**: 생성

### ESLint (.eslintrc.js)
- **Parser**: @typescript-eslint/parser
- **Plugins**: @typescript-eslint
- **Rules**:
  - `no-explicit-any`: error
  - `explicit-function-return-type`: warn
  - `no-unused-vars`: error
  - `no-floating-promises`: error

### Jest (jest.config.js)
- **Preset**: ts-jest
- **Coverage Threshold**: 70%
- **Test Environment**: node
- **Coverage Formats**: text, html, lcov

## 🎯 커버리지 임계값

최소 요구사항:
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

임계값 미달 시 CI 실패

## 📊 GitHub Actions 워크플로

### 트리거
- `main` 브랜치 push
- `develop` 브랜치 push
- `main` 브랜치 PR
- `develop` 브랜치 PR

### 실행 흐름
1. **병렬 실행**: Lint + Test
2. **순차 실행**: Build (Lint, Test 성공 시)

### 아티팩트
- **Coverage Report**: 30일 보관
- **Build Output**: 30일 보관

## 🔧 GitHub 저장소 설정

### 1. 파일 업로드
```bash
git clone https://github.com/heeeunyang-create/tutorial8.git
cd tutorial8

# 모든 파일 추가
git add .
git commit -m "Add TypeScript CI/CD with ESLint and Build"
git push origin main
```

### 2. Codecov 설정 (선택)
1. https://codecov.io 가입
2. 저장소 연결
3. 토큰 발급
4. GitHub Settings → Secrets → `CODECOV_TOKEN` 추가

## ✅ 주요 특징

### 병렬 실행
- ✅ Lint와 Test 동시 실행으로 **시간 절약**
- ✅ 각 작업 독립적으로 실행 및 결과 확인

### 순차 실행
- ✅ 테스트 통과 후에만 빌드 실행
- ✅ **불필요한 빌드 방지** (실패한 코드 빌드 안 함)

### TypeScript
- ✅ 강력한 타입 체크
- ✅ 최신 ES 기능 사용
- ✅ 자동 타입 선언 파일 생성

### ESLint
- ✅ 코드 품질 검증
- ✅ TypeScript 특화 규칙
- ✅ 자동 수정 가능

### 다중 Node 버전
- ✅ 18.x, 20.x 호환성 검증
- ✅ Matrix strategy로 효율적 테스트

## 🔍 CI 상태 확인

GitHub Actions 탭에서:
- ✅ 각 Job 실행 상태
- ✅ 병렬/순차 실행 시각화
- ✅ 빌드 아티팩트 다운로드
- ✅ 커버리지 리포트 확인

## 📝 모범 사례

1. **커밋 전** 로컬에서 먼저 실행:
   ```bash
   npm run lint
   npm test
   npm run build
   ```

2. **ESLint 경고 수정**:
   ```bash
   npm run lint:fix
   ```

3. **커버리지 확인**:
   ```bash
   npm run test:coverage
   open coverage/index.html
   ```

## 🚨 문제 해결

### ESLint 오류
```bash
# 자동 수정 시도
npm run lint:fix

# 특정 파일 무시: .eslintrc.js의 ignorePatterns에 추가
```

### TypeScript 컴파일 오류
```bash
# 타입 체크만
npx tsc --noEmit

# 설정 확인
npx tsc --showConfig
```

### 테스트 실패
```bash
# 단일 테스트 실행
npm test -- calculator.test.ts

# Watch 모드로 디버깅
npm run test:watch
```

---

**참고**: 모든 CI 체크를 통과해야 PR 병합이 가능합니다!
