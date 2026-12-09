import { Route, Routes } from 'react-router-dom'
import SiteLayout from './layout/SiteLayout'
import Home from './layout/Home'
import Notice from './layout/Notice'
import Gallery from './layout/Gallery'
import NotFound from './pages/NotFound'

function LayoutApp() {

  return (
    <div className='App'>
      <Routes>
        <Route path='/site' element={<SiteLayout />} >
          <Route index element={<Home />} />
          <Route path="gallery.go" element={<Gallery />} />
          <Route path="notice/:no" element={<Notice />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  )
}

export default LayoutApp