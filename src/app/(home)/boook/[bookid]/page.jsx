
import Image from "next/image";

const page = async ({ params }) => {
    const { bookid } = await params;              // ← note name matches folder
    const response = await fetch(
        `https://gutendex.com/books/${bookid}`
    );
    const bookdata = await response.json();

    // for debugging – check the image URL

    return (
        <>

            <div className="lg:flex flex flex-col gap-4 lg:flex-row lg:gap-10 justify-center px-10 items-center lg:mb-20 py-10">

                <div className="">
                    <Image className="shadow-2xl transition-transform duration-300 hover:scale-110"
                        src={bookdata.formats["image/jpeg"]}
                        width={200}
                        height={200}
                        alt={bookdata.title}
                        placeholder="blur"
                        blurDataURL="/image.jpeg"
                        priority
                    />
                </div>
                <div className="sm:w-1/2  ">
                    <h1 className="text-2xl text-orange-600 font-bold">{bookdata.title}</h1>
                    <p className="text-indigo-950 leading-relaxed">{bookdata.summaries[0] || "summaries not avalabile"}</p>

                    <div className="lg:flex lg:gap-5 grid text-center lg:w-full">
                        <a rel="noopener noreferrer" target="_blank" href={bookdata.formats["text/html"]} className="cursor-pointer inline-block px-4 py-1 border mt-4 text-orange-800 rounded hover:text-white hover:bg-orange-600 active:text-white active:bg-orange-800 transition-all duration-300 ">
                            Read online
                        </a>
                        <a rel="noopener noreferrer" target="_blank" href={bookdata.formats["application/octet-stream"]} className="cursor-pointer inline-block px-4 py-1 border mt-4 rounded hover:text-white hover:bg-orange-600 active:text-white active:bg-orange-800 transition-all duration-300 text-orange-800">
                            Download
                        </a>
                        <a rel="noopener noreferrer" target="_blank" href={bookdata.formats["application/x-mobipocket-ebook"]} className="cursor-pointer inline-block px-4 py-1 border mt-4 hover:text-white hover:bg-orange-600 active:text-white active:bg-orange-800 transition-all duration-300 rounded text-orange-800">
                            Kindle Format
                        </a>
                    </div>

                </div>

            </div>
        </>
    );
};
export default page