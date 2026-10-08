import { useNavigate } from "react-router-dom";

import "./App.css";
import profileImg from "./assets/IMG_1033.JPG";
import { QRCodeSVG } from "qrcode.react";

function App() {
  //function App() 하나의 React 컴포넌트를 정의하는 함수
  const name = "엄태환";
  const studentId = "20250637";
  const department = "컴퓨터공학과";
  const goal = "사용하기 편하고 보기 좋은 웹 화면 만들기";
  const qrData =
    "이름: " + name + "\n학번:  " + studentId + "\n학과:  " + department;
  const navigate = useNavigate(); //useNavigate() React Router에서 제공하는 훅으로, 페이지 이동을 위한 함수를 반환함.
  console.log(qrData);
  return (
    //return (JSX) 브라우저에 보일 화면 구조.
    //이때 JSX는 JavaScript와 HTML을 결합한 문법으로, React에서 UI를 정의할 때 사용됨.
    <main className="page">
      <section className="profile-card">
        <span className="status"> LIVE</span>
        <div className="avatar">
          <img src={profileImg} alt="Profile" className="avatar-img" />
        </div>
        <p className="eyebrow">HELLO REACT</p>
        <h1>{name}</h1>
        <p className="department">{department}</p>

        <div className="divider"></div>
        <p className="goal">목표: {goal}</p>

        <div className="tags">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
        </div>

        <div className="qr-area">
          <QRCodeSVG value={qrData} size={100} />
          <p>학생 QR</p>
        </div>

        <button onClick={() => navigate("/grade")}>성적 조회</button>
      </section>
    </main>
  );
}
export default App;
