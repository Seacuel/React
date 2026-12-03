import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')

  const login = () => {
    if (userId === '' || password === '') {
      alert('아이디와 비밀번호를 입력해주세요.')
      return
    }

    try {
      if (userId === 'user' && password === '1234') {
        localStorage.setItem('role', 'user')
        localStorage.setItem('userName', userId)
        localStorage.setItem('isLogin', 'true')
        navigate('/user')
        return
      }

      if (userId === 'admin' && password === '1234') {
        localStorage.setItem('role', 'admin')
        localStorage.setItem('userName', '관리자')
        localStorage.setItem('isLogin', 'true')
        navigate('/admin')
        return
      }

      alert('아이디 또는 비밀번호가 올바르지 않습니다.')
    } catch (error) {
      console.error(error)
      alert('로그인 정보를 저장할 수 없습니다.')
    }
  }

  return (
    <main className="page">
      <section className="login-box">
        <h1>AI 쇼핑 도우미</h1>
        <h2>로그인</h2>
        <label htmlFor="userId">아이디</label>
        <input
          id="userId"
          type="text"
          placeholder="아이디 입력"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <label htmlFor="password">비밀번호</label>
        <input
          id="password"
          type="password"
          placeholder="비밀번호 입력"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login}>로그인</button>
        <div className="login-guide">
          <p>사용자 : user / 1234</p>
          <p>관리자 : admin / 1234</p>
        </div>
      </section>
    </main>
  )
}

export default Login
