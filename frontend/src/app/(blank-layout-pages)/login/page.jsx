// Component Imports
import Login from '@views/Login'
import Navbar from '@components/Navbar' // <-- add this (or use a relative path)

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'

const LoginPage = () => {
  // Vars
  const mode = getServerMode()

  return (
    <>
      <Login mode={mode} />
    </>
  )
}

export default LoginPage
