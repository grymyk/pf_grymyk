import Image from "next/image";
import Link from "next/link"

export default function Hero() {
    const resume_btn = `inline-flex text-white font-medium bg-gray-700
        border-0 py-2 px-6 focus:outline-none hover:bg-cyan-500
        rounded-md text-lg dark:bg-gray-300 dark:text-black
        dark:hover:bg-cyan-500 dark:hover:text-white
    `
    return (
      <section className="text-gray-700 dark:text-gray-300">
        <div className="container mx-auto w-auto flex py-8 px-4 flex-col-reverse items-center md:flex-row ">
          <div className="font-Spartan lg:flex-grow lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center w-5/6">
            <h1 className="sm:text-4xl text-3xl mb-4 font-bold text-gray-700 dark:text-gray-300">
              Hi, I am Mykola Grytsai, Urban Analyst
            </h1>
            <p className="mb-8 text-2xl leading-relaxed">
              I combine a Specialist degree in Physics,
              a background in architecture and 5+ years of software development to understand
              how cities work. I turn spatial and urban data into clear maps,
              visualizations and insights that support better planning decisions.
            </p>
            <div className="flex justify-center">
              <Link href = "/mykola-grytsai_urban-analyst.pdf" >
                  <a className = { resume_btn }
                    target = "_blank"
                    rel = "noopener noreferrer"
                    aria-label = "Go to Resumé Page"
                  >Download Resume</a>
                </Link>
            </div>
          </div>
          <div className="w-auto md:mb-5">
            <Image
                className = "object-cover object-center rounded z-0"
                alt = "Mykola Grytsai avatar"
                width = "243"
                height = "243"
                src = "/mykola_grytsai.jpg"
            />
          </div>
        </div>
      </section>
    );
}
