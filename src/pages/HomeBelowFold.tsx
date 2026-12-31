import { About } from '../sections/About';
import { Contact } from '../sections/Contact';
import { Education } from '../sections/Education';
import { Experience } from '../sections/Experience';
import { Projects } from '../sections/Projects';
import { Research } from '../sections/Research';
import { Skills } from '../sections/Skills';

/** Everything below the hero. Loaded as its own chunk so the hero renders first. */
export default function HomeBelowFold() {
  return (
    <>
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Research />
      <Education />
      <Contact />
    </>
  );
}
