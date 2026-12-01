import React from 'react'
import { Link } from 'react-router'
import { burgers } from '../data/burgers'

const MenuPage = () => {
  return (
    <section>
      <h2 className="page-title">메뉴를 골라 주세요</h2>
      <p className="desc">오늘도 갓 구운 번으로 만들어요</p>
      <ul className="menu-grid">
        {burgers.map((b) => (
          <li className="menu-card" key={b.id}>
            <Link to={`/burger/${b.id}`}>
              <p className="image" style={{ backgroundColor: b.color, backgroundImage: `url(${b.image})` }}></p>
              <h3 className="name">{b.name}</h3>
              <p className="price">{b.price.toLocaleString()}원</p>
            </Link>
            {b.badge && <span className={`tag ${b.badge}`}>{b.badge}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MenuPage