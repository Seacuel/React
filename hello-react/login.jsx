import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  //DB에서 가져온 이메일과 비밀번호
  const dbEmail = "alpha5750@naver.com";
  const dbPassword = "pyramid.6523";

  //유저가 입력한 값을 저장
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //오류메세지 저장
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    console.log("입력 이메일: ", email);
    console.log("DB 이메일: ", dbEmail);

    if (email === dbEmail && password === dbPassword) {
      //로그인 성공 시, /profile로 이동
      navigate("/profile");
    } else {
      //로그인 실패 시, 오류메세지 출력
      setMessage("이메일 또는 비밀번호가 일치하지 않습니다.");
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <p className="login-label">STUDENT LOGIN</p>
        <h1>로그인</h1>
        <p className="login-guide">학교 이메일과 비밀번호를 입력하세요.</p>
        <div className="input-group">
          <label>이메일</label>
          <input
            type="email"
            placeholder="이메일 입력"
            value={email}
            onChange={(e) => setEmail(e.target)}
          ></input>
        </div>
        <div className="input-group">
          <label>비밀번호</label>
          <input
            type="password"
            placeholder="비밀번호 입력"
            value={password}
            onChange={(e) => setPassword(e.target)}
          ></input>
        </div>
        {message && <p className="login-message">{message}</p>}
        <button onClick={handleLogin}>로그인</button>
        <p className="test-account">
          테스트 계정
          <br />
          alpha5750@naver.com
          <br />
          pyramid.6523
        </p>
      </section>
    </main>
  );
}

export default Login;
