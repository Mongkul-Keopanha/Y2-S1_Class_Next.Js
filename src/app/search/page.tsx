'use client'

import React from 'react'
import { usePathname, useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';  // must import from 'next/navigation'

export default function Search() {
    // usePathName: Catch route segment after APP_URL (http://localhost:3000)
    // eg. http://localhost3000/products - then which is the pathName?
    // the PathName is "/products"

    // useRouter (hard navigation)
    const router = useRouter();
    const pathName = usePathname();
    // searchParams
    const searchParams = useSearchParams();

  return (
    <div>
        PathName: {pathName}
        {/* Button navigation using router */}
        <br /><br />
        <button className='border p-4 rounded' onClick={()=> router.push('/')}>
            Home Page
        </button> <br /><br />

        {/* Button forward route using router */}
        <button className='border p-4 rounded' onClick={()=> router.forward()}>
            Next Page
        </button> <br /><br />

        {/* Button backward route using router */}
        <button className='border p-4 rounded' onClick={()=> router.back()}>
            Back from previous page
        </button> <br /><br />

        {/* Search params */}
        Search params: {searchParams.get("category")}
    </div>
  );
}
