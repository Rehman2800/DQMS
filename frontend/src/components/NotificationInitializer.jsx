'use client'
import { useEffect } from 'react'
import { setupSDKAndGetToken } from '@/utils/PushNotifications'

export default function NotificationInitializer({ userId }) {
  useEffect(() => {
    if (userId) {
      setupSDKAndGetToken(userId)
    }
  }, [userId])

  return null // This component doesn't render anything
}
