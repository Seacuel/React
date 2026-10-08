import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const navigate = useNavigate();

  // 그래프 표시 여부
  const [showGraph, setShowGraph] = useState(false);

  const [users, setUsers] = useState([
    { id: 1, name: "홍길동", point: 8500 },
    { id: 2, name: "김철수", point: 12000 },
    { id: 3, name: "이영희", point: 5500 },
  ]);

  const isLogin = localStorage.getItem("isLogin");
  const role = localStorage.getItem("role");

  // 관리자만 접근 가능
  if (isLogin !== "true" || role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("isLogin");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <main>
      <h1>관리자 포인트 관리</h1>

      <h2>사용자 목록</h2>

      {users.map((user) => (
        <div key={user.id}>
          <span>{user.name}</span>{" "}
          <strong>{user.point.toLocaleString()} P</strong>
        </div>
      ))}

      <br />

      <p>전체 사용자: {users.length}명</p>

      <div className="button-area">
        <button onClick={() => setShowGraph(!showGraph)}>
          {showGraph ? "그래프 닫기" : "그래프 보기"}
        </button>

        <button onClick={handleLogout}>로그아웃</button>
      </div>

      {/* 그래프 표시 */}
      {showGraph && (
        <section className="graph-area">
          <h2>사용자별 포인트 그래프</h2>
          {users.map((user) => (
            <div className="graph-row" key={user.id}>
              <span className="graph-name">{user.name}</span>
              <div className="graph-background">
                <div
                  className="graph-bar"
                  style={{ width: `${(user.point / 12000) * 100}%` }}
                ></div>
              </div>
              <strong>{user.point.toLocaleString()} P</strong>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

export default App;
