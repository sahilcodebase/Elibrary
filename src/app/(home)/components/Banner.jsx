import Image from "next/image"


const Banner = () => {
    return (
        <>
      

            <div className="max-w-7xl relative  mx-auto flex justify-center mt-5">
                <Image
                    src='/paper.jpg'
                    width={800}
                    height={0}
                    loading="eager"
                    alt="paper-bg"
                    className="h-60 brightness-75 max-w-[800px] object-cover   rounded-xl"
                    
                    />
            

            <div>
                <Image src= '/book.png'
                 width={200}
                 height={200}
                 className="absolute right-70"
                alt="Book"
                  /> 
            </div>

            <div className="absolute top-20 text-4xl text-white left-65 ">
                <h1>connect, share  and trade your <br />  favourite Reads...</h1>
            </div>
            </div>
                    
        </>
    )
}

export default Banner