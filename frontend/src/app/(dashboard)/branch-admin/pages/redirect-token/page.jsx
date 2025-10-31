import React from 'react'
import RedirectCard from '@/app/(dashboard)/branch-admin/pages/RedirectCard/page'

function page() {
    return (
        <h1 className='mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4'>
            <RedirectCard />
            <RedirectCard />
            <RedirectCard />
            <RedirectCard />
            <RedirectCard />
        </h1>
    )
}

export default page
