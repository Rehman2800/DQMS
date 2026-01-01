'use client'
import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { useLoader } from '@/context/LoaderContext'

export default function LoaderHandler() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { setLoading } = useLoader()

  useEffect(() => {
    // Whenever the URL path or search parameters change,
    // it means the new page has mounted. Turn off the loader!
    setLoading(false)
  }, [pathname, searchParams, setLoading])

  return null
}
