import { Outlet } from 'react-router-dom'
import Header from '../common/Header'
import Footer from '../common/Footer'


export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
