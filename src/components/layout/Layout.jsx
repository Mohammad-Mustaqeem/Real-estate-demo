import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import AnimatedBackground from '../common/AnimatedBackground'
import MouseGlow from '../common/MouseGlow'
import ScrollToTop from '../common/ScrollToTop'

export default function Layout() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <MouseGlow />
      <ScrollToTop />
      <Navbar />
      <div className="relative z-10">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
