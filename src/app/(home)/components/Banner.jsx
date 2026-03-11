import Image from "next/image"


const Banner = () => {
    return (
        <>
      

            <div className="lg:max-w-7xl relative flex items-center  mx-auto lg:flex  lg:justify-center mt-5">
                <Image 
                    src='/paper.jpg'
                    width={800}
                    height={0}
                    loading="eager"
                    alt="paper-bg"
                    className="lg:h-60 h-50 brightness-75 lg:max-w-200 object-cover   lg:rounded-xl"
                    
                    />
            

            <div>
                <Image src= '/book.png'
                 width={200}
                 height={200}
                 className="absolute top-0 h-50 w-50   right-0 lg:right-70"
                alt="Book"
                  /> 
            </div>

            <div className="absolute font-bold w-32 lg:w-full px-2 top-4 lg:top-20 text-xl lg:text-4xl text-white lg:left-65 ">
                <h1>connect, share  and trade your <br />  favourite Reads...</h1>
            </div>

           
            </div>
                    
        </>
    )
}

export default Banner