import Image from 'next/image';
import { PUBLISHED_SPORTS, TENNIS } from '@/data/sports';

const SportStrip = ({ tone = 'soft' }) => {
  const muted = tone === 'muted';
  const tennisOnly = PUBLISHED_SPORTS.length === 1 && PUBLISHED_SPORTS[0].id === 'tennis';
  const chips = tennisOnly
    ? TENNIS.stages.map((stage) => stage.label)
    : PUBLISHED_SPORTS.map((sport) => sport.label);

  return (
    <section id="sports" className={`scroll-mt-24 py-10 md:py-12 ${muted ? 'bg-[#F3F3F5]' : 'bg-white'}`}>
      <div className="container mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-2xl font-semibold text-tof-indigo md:text-3xl">
          {tennisOnly ? 'Built for youth tennis development.' : 'One methodology. Multiple disciplines.'}
        </h2>
        <p className="mt-2 text-sm text-tof-indigo/70 md:text-base">
          {tennisOnly
            ? 'Structured tennis learning objectives and coaching resources across Red, Orange and Green tennis.'
            : 'Sport-specific learning objectives and coaching resources.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {chips.map((label) => (
            <div
              key={label}
              className={`inline-flex items-center gap-2 px-5 py-3 font-heading text-base font-semibold text-tof-indigo ${
                muted ? 'bg-white' : 'bg-[#F3F3F5]'
              }`}
            >
              <Image src="/tennisbal.png" alt="" width={22} height={22} className="opacity-90" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SportStrip;
