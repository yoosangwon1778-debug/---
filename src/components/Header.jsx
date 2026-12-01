import React from 'react'
import { Link, NavLink } from 'react-router'

const Header = ({ cartCount }) => {        
  return (
    <header>
      <h1>
        <Link to="/">유상원의 버거가게</Link>
      </h1>
      <nav>
        <ul>
          <li><NavLink to="/" end>메뉴</NavLink></li>
          <li>                                
            <NavLink to="/cart">
              장바구니 <span className="cart-badge">{cartCount}</span>
            </NavLink>
          </li>
          <li><a href="#">매장 안내</a></li>
          <li><a href="#">주문 내역</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header