import AdminMenu from '../components/AdminMenu'

function AdminUsers() {
  const users = [
    { id: 'user', name: '홍길동', role: 'user', status: '정상' },
    { id: 'user02', name: '김철수', role: 'user', status: '정상' },
    { id: 'user03', name: '이영희', role: 'user', status: '정상' }
  ]

  return (
    <main className="page admin-page">
      <section className="container">
        <AdminMenu />
        <h1>사용자 목록</h1>
        <p>전체 사용자 : {users.length}명</p>
        <div className="admin-user-list">
          {users.map((user, index) => (
            <div className="user-admin-item" key={user.id}>
              <h3>{user.name}</h3>
              <p>번호 : {index + 1}</p>
              <p>ID : {user.id}</p>
              <p>역할 : {user.role}</p>
              <p>상태 : {user.status}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default AdminUsers
