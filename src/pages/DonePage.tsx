import { Link, Navigate, useLocation } from 'react-router'
import type { OrderInfo } from '../types'

const DonePage = () => {
  const location = useLocation()
  const order = location.state as OrderInfo | null

  if (!order) {
    return <Navigate to="/" replace />
  }

  const { count, total } = order

  return (
    <section className="done">
      <p className="check">✅</p>
      <h2>주문 완료!</h2>
      <p className="number">
        총 <strong>{count}</strong>개 · {total.toLocaleString()}원
      </p>
      <p className="done-text">
        주문하신 버거를 준비하고 있어요
        <br />
        잠시만 기다려 주세요
      </p>
      <Link to="/" className="btn">처음으로</Link>
    </section>
  )
}

export default DonePage