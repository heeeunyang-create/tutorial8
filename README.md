# Tutorial8 - CI/CD with GitHub Actions

이 프로젝트는 GitHub Actions를 사용한 자동화된 CI/CD 파이프라인을 포함합니다.

## 🚀 GitHub Actions 워크플로

### 자동 실행 트리거
- **Push**: `main`, `develop` 브랜치에 코드가 푸시될 때
- **Pull Request**: `main`, `develop` 브랜치로 PR이 생성될 때

### 워크플로 단계

1. **코드 체크아웃** (`actions/checkout@v4`)
   - 저장소의 코드를 워크플로 환경으로 가져옵니다

2. **Node.js 설정** (`actions/setup-node@v4`)
   - Node.js 18.x와 20.x 버전에서 테스트 실행 (Matrix Strategy)
   - npm 캐싱으로 빌드 속도 향상

3. **의존성 설치**
   - `npm ci` 명령으로 깨끗한 의존성 설치
   - package-lock.json 기반 정확한 버전 설치

4. **테스트 실행**
   - `npm test` 명령으로 모든 테스트 실행
   - Jest 테스트 프레임워크 사용

5. **커버리지 리포트 생성**
   - `npm run test:coverage` 명령 실행
   - Node.js 20.x 버전에서만 실행

6. **커버리지 업로드 (Codecov)**
   - Codecov 서비스에 커버리지 리포트 업로드
   - `CODECOV_TOKEN` 시크릿 필요

7. **커버리지 아티팩트 저장**
   - GitHub Actions 아티팩트로 커버리지 리포트 저장
   - 30일간 보관

## 📋 설정 방법

### 1. 저장소에 파일 추가

```bash
# .github/workflows/ci.yml 파일을 저장소 루트에 추가
mkdir -p .github/workflows
cp ci.yml .github/workflows/

# package.json과 jest.config.js도 추가
git add .github/ package.json jest.config.js
git commit -m "Add GitHub Actions CI workflow"
git push
```

### 2. Codecov 설정 (선택사항)

1. [Codecov](https://codecov.io)에 가입
2. GitHub 저장소 연결
3. Codecov 토큰 발급
4. GitHub 저장소 Settings → Secrets and variables → Actions
5. `CODECOV_TOKEN` 시크릿 추가

### 3. 테스트 코드 작성

```javascript
// src/example.js
function add(a, b) {
  return a + b;
}

module.exports = { add };
```

```javascript
// src/example.test.js
const { add } = require('./example');

describe('add function', () => {
  test('adds two numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
  });
});
```

## 📊 커버리지 리포트

테스트 커버리지는 다음 위치에서 확인할 수 있습니다:

- **GitHub Actions Artifacts**: 워크플로 실행 후 다운로드 가능
- **Codecov Dashboard**: Codecov 설정 시 온라인 대시보드 제공
- **로컬**: `npm run test:coverage` 실행 후 `coverage/index.html` 파일 열기

## 🔧 커버리지 임계값

현재 설정된 최소 커버리지 임계값:
- Branches: 70%
- Functions: 70%
- Lines: 70%
- Statements: 70%

임계값 미달 시 테스트가 실패합니다.

## 🛠️ 로컬 개발

```bash
# 의존성 설치
npm install

# 테스트 실행
npm test

# 커버리지 포함 테스트
npm run test:coverage

# Watch 모드로 테스트
npm run test:watch
```

## 📝 주요 특징

✅ 다중 Node.js 버전 테스트 (18.x, 20.x)  
✅ 자동 의존성 캐싱으로 빌드 시간 단축  
✅ 테스트 커버리지 자동 생성 및 업로드  
✅ 30일간 커버리지 리포트 아티팩트 보관  
✅ PR 및 Push마다 자동 실행  
✅ 커버리지 임계값 자동 검증  

## 🔄 워크플로 상태 확인

저장소의 "Actions" 탭에서 각 워크플로 실행 상태를 확인할 수 있습니다.

---

**참고**: Codecov 토큰이 없어도 워크플로는 정상 실행되며, 커버리지는 GitHub Actions 아티팩트로 저장됩니다.
