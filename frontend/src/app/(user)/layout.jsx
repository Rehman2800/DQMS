import Providers from '@components/Providers.jsx'
import Navbar from '@/components/layout/vertical/Navbar.jsx'
import {cookies} from "next/headers";
import NotificationInitializer from "@components/NotificationInitializer.jsx";

const Layout = async ({children}) => {
  // Vars
  const direction = 'ltr'

//This is server component so custom-hook cannot be used
  const cookieStore = await cookies()
  const userData = cookieStore.get('user')

  let user = null
  if (userData) {
    user = JSON.parse(userData.value)
  }
  return (
    <Providers direction={direction}>
      {user && <NotificationInitializer userId={user?.id} />}
      <div>
        <Navbar/>
        {children}
      </div>
    </Providers>
  )
}

export default Layout


