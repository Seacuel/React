import AdminMenu from '../components/AdminMenu'

function AdminHistory() {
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

  const totalCount = history.length

  return (
    <main className="page admin-page">
      <section className="container">
        <AdminMenu />
        <h1>전체 추천 기록</h1>
        {errorMessage ? <p role="alert">{errorMessage}</p> : (
          <>
            <p>전체 추천 횟수 : {totalCount}회</p>
            {history.length === 0
              ? <p>전체 추천 기록이 없습니다.</p>
              : history.map((item, index) => (
                <div className="admin-history-item" key={index}>
                  <h3>{index + 1}. {item.category}</h3>
                  <p>예산 : {item.budget}원</p>
                  <p>사용 목적 : {item.purpose}</p>
                  <p>선호 조건 : {item.preference}</p>
                  <p>추천 시간 : {item.date}</p>
                </div>
              ))}
          </>
        )}
      </section>
    </main>
  )
}

export default AdminHistory
