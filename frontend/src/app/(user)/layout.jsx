// Layout Imports
import LayoutWrapper from '@layouts/LayoutWrapper.jsx'
import VerticalLayout from '@layouts/VerticalLayout.jsx'

// Component Imports
import Providers from '@components/Providers.jsx'
import Navigation from '@components/layout/vertical/Navigation.jsx'
import Navbar from '@/app/(user)/Component/Navbar.jsx'
import VerticalFooter from '@components/layout/vertical/Footer.jsx'

const Layout = async ({ children }) => {
  // Vars
  const direction = 'ltr'

  return (
    <Providers direction={direction}>
      <Navbar/>
      {children}
    </Providers>
  )
}

export default Layout
