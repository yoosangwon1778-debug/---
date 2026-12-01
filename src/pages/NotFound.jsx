import React from 'react'
import { Link } from 'react-router'

const NotFound = () => {
  return (
    <section className="empty">
      <p className="empty-icon">🍔</p>
      <h2>페이지를 찾을 수 없어요</h2>
      <p>주소를 다시 확인해 주세요.</p>
      <Link to="/" className="btn">메뉴로 가기</Link>
    </section>
  )
}

export default NotFound