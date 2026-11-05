import { useContext } from "react";
import { ThemeContext } from "./ThemeContext.jsx";

function Footer() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <footer className="footer">
      <p>
        &copy; 학생 검색 시스템. <a href="https://cyber.chungwoon.ac.kr">홈</a>
      </p>
    </footer>
  );
}
export default Footer;
