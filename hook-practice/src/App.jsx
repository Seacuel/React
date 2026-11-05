import { useEffect, useState, useMemo, useCallback, useContext } from "react";
import "./App.css";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import StudentList from "./StudentList.jsx";
import { ThemeContext } from "./ThemeContext.jsx";

const students = [
  { id: 1, name: "김민수", major: "멀티미디어", score: 85 },
  { id: 2, name: "이영희", major: "컴퓨터공학", score: 92 },
  { id: 3, name: "박지훈", major: "전자공학", score: 76 },
  { id: 4, name: "최유진", major: "경영학과", score: 88 },
  { id: 5, name: "정현우", major: "멀티미디어", score: 95 },
  { id: 6, name: "정정환", major: "멀티미디어", score: 87 },
  { id: 7, name: "엄태환", major: "컴퓨터공학", score: 90 },
  { id: 8, name: "이주형", major: "전자공학", score: 85 },
  { id: 9, name: "홍길동", major: "경영학과", score: 73 },
  { id: 10, name: "민수혁", major: "멀티미디어", score: 84 },
];
function App() {
  const [search, setSearch] = useState("");
  const { theme } = useContext(ThemeContext);
  const filteredStudents = useMemo(() => {
    return students.filter(
      (student) =>
        student.name.includes(search.name) &&
        student.major.includes(search.major),
    );
  }, [search]);
  const averageScore = useMemo(() => {
    if (filteredStudents.length === 0) return 0;
    const total = filteredStudents.reduce(
      (sum, student) => sum + student.score,
      0,
    );
    return Math.round(total / filteredStudents.length);
  }, [filteredStudents]);
  const clearSearch = useCallback(() => {
    setSearch("");
  }, []);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("../data/data.json")
      .then((response) => response.json())
      .then((jsonData) => {
        setData(jsonData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("데이터를 불러오는 중 에러 발생:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>로딩 중...</div>;
  return (
    <main className={theme === "light" ? "page light" : "page dark"}>
      <Header>{}</Header>
      <section className="search-box">
        <label>학생 이름 검색</label>
        <div className="search-row1">
          <input
            type="text"
            placeholder="학생 이름 입력"
            value={search.name}
            onChange={(e) => setSearch({ ...search, name: e.target.value })}
          />
        </div>
        <label>학생 전공 검색</label>
        <div className="search-row2">
          <input
            type="text"
            placeholder="학생 전공 입력"
            value={search.major}
            onChange={(e) => setSearch({ ...search, major: e.target.value })}
          />
          <button onClick={clearSearch}>검색 초기화</button>
        </div>
        <p className="search-result">
          검색 결과 {filteredStudents.length}명 / 평균점수 {averageScore}점
        </p>
      </section>
      {}
      <StudentList students={filteredStudents} />
      <Footer>{}</Footer>
    </main>
  );
}

export default App;
