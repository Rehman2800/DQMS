
import LayoutWrapper from '@layouts/LayoutWrapper'
import VerticalLayout from '@layouts/VerticalLayout'
import Providers from '@components/Providers'
import Navigation from '@components/layout/vertical/Navigation'
import Navbar from '@components/layout/vertical/Navbar'
import VerticalFooter from '@components/layout/vertical/Footer'
import { cookies } from 'next/headers'
import NotificationInitializer from '@components/NotificationInitializer.jsx'


const Layout = async ({ children }) => {


  const direction = 'ltr'

  return (
    <Providers direction={direction}>

      <LayoutWrapper
        verticalLayout={
          <VerticalLayout
            navigation={<Navigation />}
            navbar={<Navbar />}
            footer={<VerticalFooter />}
          >
            {children}
          </VerticalLayout>
        }
      />
    </Providers>
  )
}

export default Layout
