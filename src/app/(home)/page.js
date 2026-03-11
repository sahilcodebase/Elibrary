

import Banner from '@/app/(home)/components/Banner'
import React, { Suspense } from 'react'
import Productlist from './components/Productlist'
import Loader from '@/components/Loader'

const page = () => {


  // data fetching 
  //  server Components --- redner first on server then client
  // client Componets --- first render on server then client
  return (
    <>
      <Banner />

      <Suspense fallback={<Loader />} >

        <Productlist />
      </Suspense>
    </>
  )
}

export default page
