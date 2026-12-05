import { DIRECTIONS } from "./copy";

const DirectionsSection = () => {
  return (
    <section className="mx-auto max-w-5xl px-5 py-12" aria-labelledby="directions-heading">
      <h2 id="directions-heading" className="text-center text-3xl text-[#f3d27a]">
        Четыре направления
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-[#f6efe2]/80">
        Эти направления можно выбрать в анкете — одно или несколько.
      </p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2">
        {DIRECTIONS.map((item, index) => (
          <li
            key={item.id}
            className="rounded-2xl border border-[#e8c56b]/35 bg-[#241033]/80 p-5"
          >
            <p className="text-sm font-semibold tracking-wide text-[#e8c56b]">
              0{index + 1}
            </p>
            <h3 className="mt-1 text-xl text-[#f6efe2]">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-[#f6efe2]/85">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default DirectionsSection;
