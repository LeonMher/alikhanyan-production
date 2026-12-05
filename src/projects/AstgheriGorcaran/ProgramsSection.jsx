import { BROAD_DIRECTIONS, CHILD_GAINS, PROJECTS } from "./copy";

const ProgramsSection = () => {
  return (
    <section className="py-8" aria-labelledby="programs-heading">
      <figure className="mx-auto max-w-6xl px-5">
        <img
          src="/astgheri-gorcaran/banner-directions.jpg"
          alt="Ночной Ереван: Каскад, Арарат и логотип «Астхери Горцаран»"
          className="w-full rounded-2xl border border-[#e8c56b]/30 object-cover"
        />
      </figure>

      <div className="mx-auto mt-14 max-w-5xl px-5">
        <h2 id="programs-heading" className="text-center text-3xl text-[#f3d27a]">
          Наши направления
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {BROAD_DIRECTIONS.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-[#e8c56b]/25 bg-[#1c0c2c] px-4 py-3 leading-snug text-[#f6efe2]"
            >
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-center text-3xl text-[#f3d27a]">Что получат дети?</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHILD_GAINS.map((item) => (
            <li
              key={item}
              className="rounded-xl bg-[#2a1244] px-4 py-4 text-center text-[#f6efe2]"
            >
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-center text-3xl text-[#f3d27a]">Наши проекты</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-[#e8c56b]/30 p-5"
            >
              <h3 className="text-lg text-[#f3d27a]">{item.title}</h3>
              <p className="mt-2 text-[#f6efe2]/85">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProgramsSection;
