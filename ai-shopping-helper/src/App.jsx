import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Login from './pages/Login.jsx'
import UserMain from './pages/UserMain.jsx'
import Shopping from './pages/Shopping.jsx'
import History from './pages/History.jsx'
import MyPage from './pages/MyPage.jsx'
import Favorites from './pages/Favorites.jsx'
import Compare from './pages/Compare.jsx'
import Settings from './pages/Settings.jsx'
import Help from './pages/Help.jsx'
import About from './pages/About.jsx'

function App() {
  useLocation()
  const isLogin = localStorage.getItem('isLogin')
  const role = localStorage.getItem('role')

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/user" element={isLogin === 'true' && role === 'user' ? <UserMain /> : <Navigate to="/" />} />
      <Route path="/shopping" element={isLogin === 'true' ? <Shopping /> : <Navigate to="/" />} />
      <Route path="/history" element={isLogin === 'true' ? <History /> : <Navigate to="/" />} />
      <Route path="/mypage" element={isLogin === 'true' ? <MyPage /> : <Navigate to="/" />} />
      <Route path="/favorites" element={isLogin === 'true' ? <Favorites /> : <Navigate to="/" />} />
      <Route path="/compare" element={isLogin === 'true' ? <Compare /> : <Navigate to="/" />} />
      <Route path="/settings" element={isLogin === 'true' ? <Settings /> : <Navigate to="/" />} />
      <Route path="/help" element={isLogin === 'true' ? <Help /> : <Navigate to="/" />} />
      <Route path="/about" element={isLogin === 'true' ? <About /> : <Navigate to="/" />} />
    </Routes>
  )
}

export default App
