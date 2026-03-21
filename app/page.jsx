import Hero from "@/components/sections/Hero/Hero";
import Stats from "@/components/sections/Stats/Stats";
import TopPrograms from "@/components/sections/TopPrograms/TopPrograms";
import Recent from "@/components/sections/Recent/Recent";
import Curriculum from "@/components/sections/Curriculum/Curriculum";
import Success from "@/components/sections/Success/Success";
import Stories from "@/components/sections/Stories/Stories";
import Partner from "@/components/sections/Partner/Partner";
import Knowledge from "@/components/sections/Knowledge/Knowledge";
import Placement from "@/components/sections/Placement/Placement";
import Ready from "@/components/sections/Ready/Ready";
import Media from "@/components/sections/Media/Media";
import Contact from "@/components/sections/Contact/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <TopPrograms />
      <Recent />
      <Curriculum />
      <Success />
      <Stories />
      <Partner />
      <Knowledge />
      <Placement />
      <Ready />
      <Media />
      <Contact />
    </div>
  );
}
