import { useNavigate } from "react-router-dom";
import "./Grade.css";

function Grade() {
  const navigate = useNavigate(); //useNavigate() React Router에서 제공하는 훅으로, 페이지 이동을 위한 함수를 반환함.
  const name = "엄태환";
  const studentId = "20250637";
  const department = "컴퓨터공학과";

  return (
    <main className="grade-page">
      <section className="grade-card">
        <p className="grade-label">MY GRADE</p>
        <h1>개인 성적 조회</h1>
        <div className="student-info">
          <p>
            <span>이름</span>
            <strong>{name}</strong>
          </p>
          <p>
            <span>학번</span>
            <strong>{studentId}</strong>
          </p>
          <p>
            <span>학과</span>
            <strong>{department}</strong>
          </p>
        </div>
        <div className="grade-divider"></div>
        <h2>수강 성적 과목</h2>
        <div className="subject-list">
          <div className="subject">
            <span>프론트엔드 프로그래밍</span>
            <strong>A+</strong>
          </div>
          <div className="subject">
            <span>멀티미디어 프로그래밍</span>
            <strong>A+</strong>
          </div>
          <div className="subject">
            <span>데이터베이스</span>
            <strong>A+</strong>
          </div>
        </div>

        <div className="gpa-box">
          <p>총 학점</p>
          <strong>4.5 / 4.5</strong>
        </div>

        <button onClick={() => navigate("/")}>홈으로 돌아가기</button>
      </section>
    </main>
  );
}

export default Grade;
