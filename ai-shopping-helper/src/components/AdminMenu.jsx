import { useNavigate } from 'react-router-dom'

function AdminMenu() {
  const navigate = useNavigate()

  const logout = () => {
    try {
      localStorage.removeItem('isLogin')
      localStorage.removeItem('role')
      navigate('/', { replace: true })
    } catch (error) {
      console.error(error)
      alert('로그아웃 처리에 실패했습니다.')
    }
  }

  return (
    <nav className="admin-menu">
      <button onClick={() => navigate('/admin')}>홈</button>
      <button onClick={() => navigate('/admin/users')}>사용자</button>
      <button onClick={() => navigate('/admin/history')}>전체 기록</button>
      <button onClick={() => navigate('/admin/dashboard')}>통계</button>
      <button onClick={() => navigate('/admin/settings')}>설정</button>
      <button className="logout-button" onClick={logout}>로그아웃</button>
    </nav>
  ) 
}

export default AdminMenu
