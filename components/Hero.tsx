import React from 'react'
import { Spotlight } from './ui/spotlight'
import { DotBackgroundDemo } from './ui/dotbg'
import { TextGenerateEffect } from './ui/text-generate-effect'
import { cn } from "@/lib/utils";
import { FaHome, FaLocationArrow } from 'react-icons/fa';
import { HoveredLink } from './ui/navbar-menu';
import { FloatingNav } from './ui/floating-navbar';

const Hero = () => {
    return (
        <div>
            <Spotlight className="-top-40 -left-10
md:-left-32 md:-top-20 h-screen" fill="white" />
            <Spotlight className="top-10 h-[80vh]
w-[50vw]" fill="purple" />
            <Spotlight className="top-28 left-80 h-[80vh] w-
[50vw]" fill="blue" />
            <div className="flex h-screen w-full items-center justify-center bg-white dark:bg-black">
                <div
                    className={cn(
                        "absolute inset-1",
                        "[background-size:20px_20px]",
                        "[background-image:radial-gradient(#d4d4d4_0.1px,transparent_0.1px)]",
                        "dark:[background-image:radial-gradient(#404040_1px,transparent_0.1px)]",
                    )}
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_5%,black)] dark:bg-black"></div>
                <div className="flex justify-center relative my-20
Z-10">
                    <div className='max-w-[89vw] md:max-w-2xl
lg:max-w-[60vw] flex flex-col items-center justify-center'>
                        <h2 className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
                            Welcome to the CSociety </h2>
                        <TextGenerateEffect className="text-center text-[30px] md:text-5xl lg:text-6xl"
                            words="Transforming Concepts into Seamless User Experiences" />
                        <p className="text-center md: tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
                            Hi, I'm Pranay, a Frontend Developer based in India.
                        </p>
                        <button className="relative inline-flex h-12 overflow-hidden  rounded-xl p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                            <span className="inline-flex h-full w-full  cursor-pointer items-center justify-center rounded-xl bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                                Let's Explore <FaLocationArrow className='mx-2' />
                            </span>
                        </button>
                    </div>
                </div>
            </div>

                    <FloatingNav navItems={[
                        {name: 'Home', link: '/', icon: <FaHome />},
                        {name: 'Skills', link: '#Skills', icon: <FaHome />}
                    ]}/>

        </div>
    )
}

export default Hero