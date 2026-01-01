// Third-party Imports
import 'react-perfect-scrollbar/dist/css/styles.css'
import 'leaflet/dist/leaflet.css'

// Style Imports
import '@/app/globals.css'
import NextTopLoader from 'nextjs-toploader'
// Generated Icon CSS Imports
import '@assets/iconify-icons/generated-icons.css'

import { Toaster } from 'sonner'
import Providers from '@/lib/provider.js'
import { LoaderProvider } from '@/context/LoaderContext'
import LoaderHandler from '@/components/LoaderHandler'

export const metadata = {
  title: 'Demo: Materio - NextJS Dashboard Free',
  description:
    'Develop next-level web apps with Materio Dashboard Free - NextJS. Now, updated with lightning-fast routing powered by MUI and App router.'
}

const RootLayout = ({ children }) => {
  return (
    <html id='__next' dir='ltr'>
      <body className='flex is-full min-bs-full flex-auto flex-col'>
        <NextTopLoader showSpinner={false} color={'purple'} zIndex={9999} />
        <LoaderProvider>
          <LoaderHandler />

          <Providers>
            {children}
          </Providers>
        </LoaderProvider>

        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}

export default RootLayout
