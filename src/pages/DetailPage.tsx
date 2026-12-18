import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router'
import { burgers } from '../data/burgers'
import type { Burger } from '../types'

type DetailPageProps = { onAdd: (burger: Burger, count: number) => void }

const DetailPage = ({ onAdd }: DetailPageProps) => {
  const { id } = useParams()
  const [count, setCount] = useState(1)
  const navigate = useNavigate()
  const burger = burgers.find((b) => b.id === Number(id))

  if (!burger) {
    return (
      <section className="empty">
        <p>없는 메뉴입니다.</p>
        <Link to='/' className='btn'>홈으로 가기</Link>
      </section>
    )
  }

  const handleAdd = () => {
    onAdd(burger, count)
    navigate('/cart')
  }
  return (
    <>
      <p className="back">
        <button className='link-btn' onClick={() => navigate(-1)}>메뉴로 돌아가기</button>
      </p>
      <section className="detail">
        <p
          className="image"
          style={{ backgroundColor: burger.color, backgroundImage: `url(${burger.image})` }}
        ></p>
        <div className="info">
          <h2 className="name">{burger.name}</h2>
          <p className="price">{burger.price.toLocaleString()}원</p>
          <p className="text">{burger.desc}</p>
        </div>
        <div className="qty-row">
          <span>수량</span>
          <div className="qty">
            <button onClick={() => setCount(count - 1)} disabled={count === 1}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        </div>
        <button className="btn full" onClick={handleAdd}>
          {(burger.price * count).toLocaleString()}원 담기
        </button>
      </section>
    </>
  )
}

export default DetailPage