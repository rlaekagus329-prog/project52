import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState("서버 연결 대기 중...");

  useEffect(() => {
    // 백엔드(5000번 포트)에 데이터 요청!
    axios.get('http://127.0.0.1:5000/api/test')
        .then((response) => {
          setMessage(response.data.message);
        })
        .catch((error) => {
          console.error("서버 연결 에러:", error);
          setMessage("백엔드 서버와 연결할 수 없습니다. ㅠㅠ");
        });
  }, []);

  return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h1>⚛️ 담현님의 풀스택 프로젝트</h1>
        <hr style={{ width: '300px' }} />
        <h3>👇 백엔드에서 날아온 실시간 메시지 👇</h3>
        <h2 style={{ color: '#007bff' }}>{message}</h2>
      </div>
  );
}

export default App;