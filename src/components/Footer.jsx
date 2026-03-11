import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <div className='mt-4 lg:text-xl   py-4 px-4 flex gap-4 justify-center border-t  text-center text-sm'>
        &copy; {new Date().getFullYear()} Elibrary All rights reserved

        <div>
          <Link className='text-orange-800 hover:text-indigo-900' href={'/'}>
          Home
          </Link>
        </div>
    </div>
  )
}

export default Footer