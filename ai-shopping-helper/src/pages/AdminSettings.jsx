import { useState } from 'react'
import AdminMenu from '../components/AdminMenu'

function readSetting(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch (error) {
    console.error('서비스 설정을 읽을 수 없습니다.', error)
    return fallback
  }
}

function AdminSettings() {
  const [serviceName, setServiceName] = useState(
    () => readSetting('serviceName', 'AI 쇼핑 도우미') || 'AI 쇼핑 도우미'
  )
  const [notice, setNotice] = useState(() => readSetting('notice', ''))
  const [serviceOpen, setServiceOpen] = useState(
    () => readSetting('serviceOpen', 'true') !== 'false'
  )

  const saveAdminSettings = () => {
    if (serviceName.trim() === '') {
      alert('서비스 이름을 입력해주세요.')
      return
    }

    try {
      localStorage.setItem('serviceName', serviceName)
      localStorage.setItem('notice', notice)
      localStorage.setItem('serviceOpen', String(serviceOpen))
      alert('관리자 설정이 저장되었습니다.')
    } catch (error) {
      console.error(error)
      alert('관리자 설정을 저장할 수 없습니다.')
    }
  }

  return (
    <main className="page admin-page">
      <section className="container">
        <AdminMenu />
        <h1>서비스 설정</h1>
        <div className="admin-settings-form">
          <label htmlFor="serviceName">서비스 이름</label>
          <input
            id="serviceName"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
          />
          <label htmlFor="notice">공지사항</label>
          <textarea
            id="notice"
            value={notice}
            onChange={(e) => setNotice(e.target.value)}
          />
          <label className="admin-checkbox">
            <input
              type="checkbox"
              checked={serviceOpen}
              onChange={(e) => setServiceOpen(e.target.checked)}
            />
            서비스 운영
          </label>
          <button onClick={saveAdminSettings}>설정 저장</button>
        </div>
      </section>
    </main>
  )
}

export default AdminSettings
