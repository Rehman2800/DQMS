'use client'

import Link from 'next/link'
import classnames from 'classnames'
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'

const FooterContent = () => {
  const { isBreakpointReached } = useVerticalNav()

  return (
    <div
      className={classnames(
        verticalLayoutClasses.footerContent,
        'flex items-center justify-between flex-wrap gap-4'
      )}
    >
      <p>
        <span>{`© ${new Date().getFullYear()} `}</span>
        <span className="font-semibold text-primary">DQMS</span>
        <span>{` — Efficient queues, smoother service.`}</span>
      </p>

      {!isBreakpointReached && (
        <div className="flex items-center gap-4">
          <Link href="/privacy-policy" className="text-primary">
            Privacy Policy
          </Link>

          <Link href="/terms-of-use" className="text-primary">
            Terms & Conditions
          </Link>

          <Link href="/support" className="text-primary">
            Support
          </Link>
        </div>
      )}
    </div>
  )
}

export default FooterContent
