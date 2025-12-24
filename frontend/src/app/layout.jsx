// Third-party Imports
import 'react-perfect-scrollbar/dist/css/styles.css'
import 'leaflet/dist/leaflet.css'

// Style Imports
import '@/app/globals.css'

// Generated Icon CSS Imports
import '@assets/iconify-icons/generated-icons.css'

import { Toaster } from 'sonner'
import Providers from '@/lib/provider.js'
import NextTopLoader from 'nextjs-toploader'

export const metadata = {
  title: 'Demo: Materio - NextJS Dashboard Free',
  description:
    'Develop next-level web apps with Materio Dashboard Free - NextJS. Now, updated with lightning-fast routing powered by MUI and App router.'
}

const RootLayout = ({ children }) => {
  const direction = 'ltr'

  return (
    <html id='__next' dir={direction}>
    <body className='flex is-full min-bs-full flex-auto flex-col'>

    {/* Wrap entire app with Redux */}
    <Providers>
      <NextTopLoader
        color="purple"
        showSpinner={true}
        shadow="0 0 10px purple, 0 0 5px purple"
      />
      {children}
    </Providers>

    <Toaster richColors position="top-right" />
    </body>
    </html>
  )
}

export default RootLayout
