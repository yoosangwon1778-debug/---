import React from 'react'
import { Outlet } from 'react-router'
import Header from './Header'

const Layout = ({ cartCount }) => {
  return (
    <div>
      <Header cartCount={cartCount} />
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout