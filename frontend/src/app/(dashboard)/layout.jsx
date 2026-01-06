
import LayoutWrapper from '@layouts/LayoutWrapper'
import VerticalLayout from '@layouts/VerticalLayout'
import Providers from '@components/Providers'
import Navigation from '@components/layout/vertical/Navigation'
import Navbar from '@components/layout/vertical/Navbar'
import VerticalFooter from '@components/layout/vertical/Footer'
import { cookies } from 'next/headers'
import NotificationInitializer from '@components/NotificationInitializer.jsx'


const Layout = async ({ children }) => {
  const cookieStore = await cookies()
  const userData = cookieStore.get('user')

  let user = null
  if (userData) {
    user = JSON.parse(userData.value)
  }

  const direction = 'ltr'

  return (
    <Providers direction={direction}>
      {user && <NotificationInitializer userId={user.id} />}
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
