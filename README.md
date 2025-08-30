# Authentication Boilerplate Backend

Express.js, TypeScript, MongoDB를 사용한 사용자 인증 백엔드 보일러플레이트입니다.

## 기능

- ✅ 사용자 회원가입 및 로그인
- ✅ JWT 기반 인증 (Access Token + Refresh Token)
- ✅ 비밀번호 해싱 (bcrypt)
- ✅ 사용자 프로필 관리
- ✅ 비밀번호 변경
- ✅ 계정 비활성화
- ✅ 입력 유효성 검사
- ✅ Rate Limiting
- ✅ CORS 설정
- ✅ 보안 헤더 (Helmet)
- ✅ 에러 핸들링

## 기술 스택

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Security**: helmet, cors, express-rate-limit

## API 엔드포인트

### 인증 (Authentication)
```
POST /api/auth/register     - 회원가입
POST /api/auth/login        - 로그인
POST /api/auth/refresh-token - 토큰 갱신
```

### 사용자 (User)
```
GET    /api/user/profile       - 프로필 조회
PUT    /api/user/profile       - 프로필 수정
PUT    /api/user/change-password - 비밀번호 변경
DELETE /api/user/deactivate    - 계정 비활성화
```

### 기타
```
GET /api/health - 서버 상태 확인
```

## 설치 및 실행

1. 의존성 설치:
```bash
npm install
```

2. 환경변수 설정:
```bash
cp .env.example .env
# .env 파일을 수정하여 필요한 값들을 설정하세요
```

3. 개발 모드 실행:
```bash
npm run dev
```

4. 프로덕션 빌드:
```bash
npm run build
npm start
```

## 환경변수

- `MONGODB_URI`: MongoDB 연결 URL
- `JWT_ACCESS_SECRET`: JWT Access Token 시크릿
- `JWT_REFRESH_SECRET`: JWT Refresh Token 시크릿  
- `JWT_ACCESS_EXPIRES_IN`: Access Token 만료 시간 (기본값: 15m)
- `JWT_REFRESH_EXPIRES_IN`: Refresh Token 만료 시간 (기본값: 7d)
- `PORT`: 서버 포트 (기본값: 5000)
- `NODE_ENV`: 실행 환경 (development/production)
- `CORS_ORIGIN`: CORS 허용 오리진 (기본값: http://localhost:3000)

## 요청/응답 예시

### 회원가입
```json
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "Password123",
  "firstName": "홍",
  "lastName": "길동"
}
```

### 로그인
```json
POST /api/auth/login
{
  "email": "user@example.com", 
  "password": "Password123"
}
```

### 응답 형식
```json
{
  "success": true,
  "message": "Success message",
  "data": {
    "user": {...},
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```

## 보안 기능

- 비밀번호 해싱 (bcrypt, salt rounds: 12)
- JWT 토큰 기반 인증
- Rate limiting (일반: 100req/15분, 인증: 10req/15분)
- 입력 데이터 유효성 검사
- CORS 설정
- 보안 HTTP 헤더
- MongoDB Injection 방지

## 스크립트

- `npm run dev`: 개발 모드 실행 (nodemon)
- `npm run build`: TypeScript 빌드
- `npm start`: 프로덕션 모드 실행
- `npm run lint`: ESLint 실행