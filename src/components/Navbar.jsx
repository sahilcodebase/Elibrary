import Image from 'next/image';
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  const btnStyle = "border cursor-pointer transition-all border-orange-400 px-4  text-sm rounded-md py-2 text-orange-700 hover:bg-amber-700 hover:text-white active:bg-orange-700 active:text-white";
  return (
    <>
      <nav className='flex justify-around border-b py-2 items-center'>
        <Link href={'/'} className='text-orange-700  text-3xl' > <Image src='/images.jpeg'
          width={50 }
          height={40} 
          alt='logo'
           />  </Link>
        <div className='flex gap-4 '>

          <button className={btnStyle}>Sign in </button>
          <button className={btnStyle}>Sign Out</button>
        </div>
      </nav>

    </>
  )
}

export default Navbar
