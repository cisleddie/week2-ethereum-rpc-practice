# ethereum-rpc-practice
블록체인실습 2주차

## 과제 제출
- ckddus6147@naver.com으로 과제 제출 : 이름도 같이 보내기
---
## Week 2 활동
### 1. 실습 내용
- 이번 실습에서는 Ethereum 네트워크에 RPC 요청을 보내 블록 정보를 조회하는 방법을 학습함
- 다음 2가지 방식으로 동일한 작업을 수행
    1. JSON-RPC 직접 호출
    2. ethers.js 라이브러리를 사용
---
### 2. Dependencies 설치
```bash
npm init -y
npm install dotenv
npm install ethers
```

### 3. ".env" 세팅 방법
- `INFURA_API_KEY`라는 환경변수에 나의 키를 저장하여 다른 프로그램 파일에서 해당 변수를 불러와서 사용함
- 따라서 다음과 같이 설정 : 
```bash
INFURA_API_KEY=your_infura_api_key_here
```

### 4. 각각의 프로그램을 어떻게 돌렸는가?
- 각각의 프로그램은 다음과 같은 명령어로 실행함
```node.js
node json-rpc/index.js
node ethers/index.js
```