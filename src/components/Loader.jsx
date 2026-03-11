import React from 'react'

const Loader = () => {
  return (
    <div className='text-center justify-center flex py-20 mt-10'>

      <div className="flex flex-row  gap-2">
        <div className="w-8 h-8 rounded-full bg-blue-700 animate-bounce [animation-delay:.5s]"></div>
        <div className="w-8 h-8 rounded-full bg-blue-700 animate-bounce [animation-delay:.2s]"></div>
        <div className="w-8 h-8 rounded-full bg-blue-700 animate-bounce [animation-delay:.5s]"></div>
      </div>
    </div>
  )
}

export default Loader
