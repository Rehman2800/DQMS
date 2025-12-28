'use client'
import { createContext, useContext, useState } from 'react'

const LoaderContext = createContext(null)

export function LoaderProvider({ children }) {
  const [loading, setLoading] = useState(false)

  return (
    <LoaderContext.Provider value={{ loading, setLoading }}>
      {children}

      {loading && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent' />
        </div>
      )}
    </LoaderContext.Provider>
  )
}

export function useLoader() {
  const ctx = useContext(LoaderContext)
  if (!ctx) throw new Error('useLoader must be used inside LoaderProvider')
  return ctx
}
