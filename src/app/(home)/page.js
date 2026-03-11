

import Banner from '@/app/(home)/components/Banner'
import React from 'react'
import Productlist from './components/Productlist'

const  page =  async() => {

  const response =  await fetch("https://gutendex.com/books/",{cache:'no-store'})
  
  
 if (!response.ok) {
    throw new Error("Books not loaded")
  }
  
  const books = await response.json()
  const result = books.results

  // data fetching 
  //  server Components --- redner first on server then client
  // client Componets --- first render on server then client
  return (
  <>
  <Banner />
  <Productlist result = {result } /> 
  </>
  )
}

export default page
