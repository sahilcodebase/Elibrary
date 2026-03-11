import Image from "next/image"


const Banner = () => {
    return (
        <>
      

            <div className="lg:max-w-7xl relative  mx-auto lg:flex justify-center mt-5">
                <Image
                    src='/paper.jpg'
                    width={800}
                    height={0}
                    loading="eager"
                    alt="paper-bg"
                    className="lg:h-60 h-full brightness-75 lg:max-w-200 object-cover   lg:rounded-xl"
                    
                    />
            

            <div>
                <Image src= '/book.png'
                 width={200}
                 height={200}
                 className="absolute top-16 lg:top-0 right-24 lg:right-70"
                alt="Book"
                  /> 
            </div>

            <div className="absolute font-bold top-4 px-4 lg:top-20 text-2xl lg:text-4xl text-white lg:left-65 ">
                <h1>connect, share  and trade your <br />  favourite Reads...</h1>
            </div>

           
            </div>
                    
        </>
    )
}

export default Banner