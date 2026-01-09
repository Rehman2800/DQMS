import Providers from '@components/Providers.jsx'
import Navbar from '@/components/layout/vertical/Navbar.jsx'

const Layout = async ({children}) => {
  // Vars
  const direction = 'ltr'

  return (
    <Providers direction={direction}>
      <div>
        <Navbar/>
        {children}
      </div>
    </Providers>
  )
}

export default Layout


