import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Image from "next/image";

export default function Home() {
  return (
    <main >
      <div className="overflow-hidden">
        <Hero/>
        <Skills/>
      </div>
    </main>
  );
}
