import React from 'react'
import { Spotlight } from './ui/spotlight'
import { DotBackgroundDemo } from './ui/dotbg'
import { TextGenerateEffect } from './ui/text-generate-effect'
import { cn } from "@/lib/utils";
import { FaHome, FaLocationArrow } from 'react-icons/fa';
import { HoveredLink } from './ui/navbar-menu';
import { FloatingNav } from './ui/floating-navbar';
import { IconCloud } from './magicui/icon-cloud';

const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "android",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "androidstudio",
  "sonarqube",
  "figma",
];

const Skills = () => {
    const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`,
  );
    return (
        <div id='Skills' className='w-screen h-screen flex items-center justify-around'>
            <Spotlight className="-top-40 -left-10
md:-left-32 md:-top-20 h-screen" fill="white" />
            <Spotlight className="top-10 h-[80vh]
w-[50vw]" fill="purple" />
            <Spotlight className="top-28 left-80 h-[80vh] w-
[50vw]" fill="blue" />

<div className="grid grid-cols-4 grid-rows-6 gap-4">
    <div className="col-span-2 row-span-3">1</div>
    <div className="col-span-2 row-span-3 col-start-1 row-start-4">2</div>
    <div className="col-span-2 row-span-6 col-start-3 row-start-1 bg-slate-950/40 p-15 flex justify-center items-center scale-150">
        <IconCloud  images={images}  />
    </div>
</div>
    

        </div>
    )
}

export default Skills