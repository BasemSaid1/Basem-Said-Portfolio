import { useState } from "react";
import ProjectModal from "../components/ProjectModal";
import Hero from "../sections/Hero";
import Stats from "../sections/Stats";
import Featured from "../sections/Featured";
import Skills from "../sections/Skills";
import Timeline from "../sections/Timeline";

export default function Home() {
  const [active, setActive] = useState(null);

  return (
    <>
      <Hero />
      <Stats />
      <Featured onOpen={setActive} />
      <Skills />
      <Timeline />
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
