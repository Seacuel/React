import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Login from './pages/Login'
import UserMain from './pages/UserMain'
import Shopping from './pages/Shopping'
import History from './pages/History'
import MyPage from './pages/MyPage'
import Favorites from './pages/Favorites'
import Compare from './pages/Compare'
import Settings from './pages/Settings'
import AdminMain from './pages/AdminMain'
import AdminUsers from './pages/AdminUsers'
import AdminHistory from './pages/AdminHistory'
import AdminDashboard from './pages/AdminDashboard'
import AdminSettings from './pages/AdminSettings'
import './App.css'

function App() {
  useLocation()

  let isLogin = null
  let role = null

  try {
    isLogin = localStorage.getItem('isLogin')
    role = localStorage.getItem('role')
  } catch (error) {
    console.error('로그인 상태를 읽을 수 없습니다.', error)
  }

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/user"
        element={
          isLogin === 'true' && role === 'user'
            ? <UserMain />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/shopping"
        element={
          isLogin === 'true' && role === 'user'
            ? <Shopping />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/history"
        element={
          isLogin === 'true' && role === 'user'
            ? <History />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/mypage"
        element={
          isLogin === 'true' && role === 'user'
            ? <MyPage />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/favorites"
        element={
          isLogin === 'true' && role === 'user'
            ? <Favorites />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/compare"
        element={
          isLogin === 'true' && role === 'user'
            ? <Compare />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/settings"
        element={
          isLogin === 'true' && role === 'user'
            ? <Settings />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/admin"
        element={
          isLogin === 'true' && role === 'admin'
            ? <AdminMain />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/admin/users"
        element={
          isLogin === 'true' && role === 'admin'
            ? <AdminUsers />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/admin/history"
        element={
          isLogin === 'true' && role === 'admin'
            ? <AdminHistory />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          isLogin === 'true' && role === 'admin'
            ? <AdminDashboard />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/admin/settings"
        element={
          isLogin === 'true' && role === 'admin'
            ? <AdminSettings />
            : <Navigate to="/" replace />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
