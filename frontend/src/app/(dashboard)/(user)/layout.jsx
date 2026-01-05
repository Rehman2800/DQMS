// Layout Imports
import LayoutWrapper from '@layouts/LayoutWrapper.jsx'
import VerticalLayout from '@layouts/VerticalLayout.jsx'

// Component Imports
import Providers from '@components/Providers.jsx'
import Navigation from '@components/layout/vertical/Navigation.jsx'
import Navbar from '@/app/(dashboard)/(user)/Component/Navbar.jsx'
import VerticalFooter from '@components/layout/vertical/Footer.jsx'

const Layout = async ({ children }) => {
  // Vars
  const direction = 'ltr'

  return (
    <Providers direction={direction}>
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
        <Navbar />
        {children}
      </div>
    </Providers>
  )
}

export default Layout
