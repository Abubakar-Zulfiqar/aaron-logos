import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import CustomDesign from './pages/CustomDesign'
import Contact from './pages/Contact'
import Order from './pages/Order'
import Payment from './pages/Payment'
import Confirmation from './pages/Confirmation'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/custom-design" element={<CustomDesign />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<Order />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Route>
      </Routes>
    </>
  )
}
