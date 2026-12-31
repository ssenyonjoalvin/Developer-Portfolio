import { CloudSun, HeartPulse, LineChart, Scale } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../motion/Reveal';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';

const icons = [CloudSun, Scale, HeartPulse, LineChart];

export function Research() {
  const { research, sections } = profile;
  return (
    <Section id="research">
      <SectionHeader copy={sections.research} id="research-title" aside={research.intro} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {research.items.map((item, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 0.06}
              className="card group p-6 transition-colors hover:border-accent/40"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent-ink transition-transform duration-300 group-hover:-translate-y-0.5">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
