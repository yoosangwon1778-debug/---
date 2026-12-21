import { Outlet } from 'react-router'
import Header from './Header'

const Layout = () => {
  return (
    <div>
      <Header />
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout