import AdminMenu from '../components/AdminMenu'

function AdminMain() {
  let adminName = '관리자'
  let history = []
  let favorites = []
  let serviceOpen = true
  let errorMessage = ''

  try {
    adminName = localStorage.getItem('userName') || '관리자'
    const storedHistory = JSON.parse(localStorage.getItem('history')) || []
    const storedFavorites = JSON.parse(localStorage.getItem('favorites')) || []
    if (!Array.isArray(storedHistory) || !Array.isArray(storedFavorites)) {
      throw new Error('저장된 데이터가 배열이 아닙니다.')
    }
    history = storedHistory
    favorites = storedFavorites
    serviceOpen = localStorage.getItem('serviceOpen') !== 'false'
  } catch (error) {
    console.error(error)
    errorMessage = '저장된 서비스 정보를 불러오지 못했습니다.'
  }

  return (
    <main className="page admin-page">
      <section className="container">
        <AdminMenu />
        <h1>관리자 메인</h1>
        <h2>{adminName}님 환영합니다.</h2>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        <div className="admin-summary-area">
          <div className="admin-summary-card">
            <h3>관리자 상태</h3>
            <p>로그인 중</p>
          </div>
          <div className="admin-summary-card">
            <h3>전체 추천 횟수</h3>
            <p>{errorMessage ? '-' : `${history.length}회`}</p>
          </div>
          <div className="admin-summary-card">
            <h3>전체 관심 상품</h3>
            <p>{errorMessage ? '-' : `${favorites.length}개`}</p>
          </div>
          <div className="admin-summary-card">
            <h3>서비스 상태</h3>
            <p>{errorMessage ? '-' : serviceOpen ? '운영 중' : '중지'}</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AdminMain
