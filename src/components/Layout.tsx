import { Outlet } from 'react-router'
import Header from './Header'

type LayoutProps = { cartCount: number }

const Layout = ({ cartCount }: LayoutProps) => {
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