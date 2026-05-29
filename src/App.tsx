import { Routes, Route } from 'react-router'
import { AppProvider } from './context/AppContext'
import { useApp } from './context/AppContext'
import Home from './pages/Home'
import ItemDetail from './pages/ItemDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderTracking from './pages/OrderTracking'
import TVMenu from './pages/TVMenu'

function AppContent() {
  const { state } = useApp();

  // Render based on screen state for PWA feel
  switch (state.screen) {
    case 'home':
      return <Home />;
    case 'item-detail':
      return <ItemDetail />;
    case 'cart':
      return <Cart />;
    case 'checkout':
      return <Checkout />;
    case 'order-tracking':
      return <OrderTracking />;
    case 'tv-menu':
      return <TVMenu />;
    default:
      return <Home />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="/tv-menu" element={<TVMenu />} />
        <Route path="*" element={<AppContent />} />
      </Routes>
    </AppProvider>
  )
}
