import AdminMenu from '../components/AdminMenu'

function AdminDashboard() {
  let history = []
  let errorMessage = ''

  try {
    const storedHistory = JSON.parse(localStorage.getItem('history')) || []
    if (!Array.isArray(storedHistory) || storedHistory.some(item => !item || typeof item !== 'object' || Array.isArray(item))) {
      throw new Error('추천 기록 형식이 올바르지 않습니다.')
    }
    history = storedHistory
  } catch (error) {
    console.error(error)
    errorMessage = '추천 기록을 불러오지 못했습니다.'
  }

  const shoesCount = history.filter(item => item.category === '운동화').length
  const notebookCount = history.filter(item => item.category === '노트북').length
  const earphoneCount = history.filter(item => item.category === '이어폰').length
  const bagCount = history.filter(item => item.category === '가방').length

  return (
    <main className="page admin-page">
      <section className="container">
        <AdminMenu />
        <h1>추천 통계</h1>
        {errorMessage ? <p role="alert">{errorMessage}</p> : (
          <>
            <div className="admin-stat-area">
              <div className="stat-card">
                <h3>전체 추천</h3>
                <p>{history.length}회</p>
              </div>
              <div className="stat-card">
                <h3>운동화</h3>
                <p>{shoesCount}회</p>
              </div>
              <div className="stat-card">
                <h3>노트북</h3>
                <p>{notebookCount}회</p>
              </div>
              <div className="stat-card">
                <h3>이어폰</h3>
                <p>{earphoneCount}회</p>
              </div>
              <div className="stat-card">
                <h3>가방</h3>
                <p>{bagCount}회</p>
              </div>
            </div>
            <h2>카테고리별 이용 현황</h2>
            <div className="admin-chart">
              <div className="bar-row">
                <span>운동화</span>
                <div className="bar" style={{ width: shoesCount * 40 }} />
                <strong>{shoesCount}</strong>
              </div>
              <div className="bar-row">
                <span>노트북</span>
                <div className="bar" style={{ width: notebookCount * 40 }} />
                <strong>{notebookCount}</strong>
              </div>
              <div className="bar-row">
                <span>이어폰</span>
                <div className="bar" style={{ width: earphoneCount * 40 }} />
                <strong>{earphoneCount}</strong>
              </div>
              <div className="bar-row">
                <span>가방</span>
                <div className="bar" style={{ width: bagCount * 40 }} />
                <strong>{bagCount}</strong>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default AdminDashboard
