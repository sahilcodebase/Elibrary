import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Productlist = async () => {
  const response = await fetch("https://gutendex.com/books")


  if (!response.ok) {
    throw new Error("Books not loaded")
  }

  const books = await response.json()
  const result = books.results


  return (
    <>

      <div className='max-w-3xl py-5 mb-8 lg:mb-16   mx-auto '>

        <div className='grid grid-cols-1  lg:grid-cols-3 gap-5 '>
          {result.map((data, index) => {
            return <div key={index} className='lg:w-60 py-1 border border-white shadow-lg shadow-gray-400 rounded-xl flex  px-2 gap-4 h-40'>
              <div className=''><Image src={data.formats["image/jpeg"]}
                width={90}
                height={70}
                alt='bookimage'
                className='object-cover'
              />


              </div>

              <div className=''>
                <h1 className='w-20 line-clamp-2
 text-orange-600 '>{data.title.split(";")[0]}</h1>


                {data.authors.map((authorname, id) => {
                  return <h1 key={id} className='text-sm text-indigo-950    '>{authorname.name}</h1>
                })}


                <Link href={`/boook/${data.id}`}>  <button className='border mt-2 rounded w-24 hover:bg-orange-600 hover:text-white transition-all border-orange-600 py-1 px-2   text-sm active:text-white active:bg-orange-800 text-indigo-950 font-medium'>Read More</button></Link>

              </div>
            </div>
          })}

         

        </div>

      </div>
    </>
  )
}

export default Productlist
