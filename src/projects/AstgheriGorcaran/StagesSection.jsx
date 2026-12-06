import { STAGES } from "./copy";
import { scrollToApplicationForm } from "./formUtils";

const StagesSection = () => {
  return (
    <section className="mx-auto max-w-3xl px-5 py-12" aria-labelledby="stages-heading">
      <h2 id="stages-heading" className="text-center text-3xl text-[#f3d27a]">
        Как проходят 2 месяца
      </h2>
      <ol className="mt-8 space-y-4">
        {STAGES.map((stage, index) => (
          <li key={stage.weeks} className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8c56b] font-bold text-[#2a1608]">
              {index + 1}
            </span>
            <div>
              <h3 className="text-lg text-[#f6efe2]">{stage.weeks}</h3>
              <p className="mt-1 leading-relaxed text-[#f6efe2]/85">{stage.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mt-14 text-2xl text-[#f3d27a]">Финал и ожидаемые результаты</h2>
      <p className="mt-4 leading-relaxed text-[#f6efe2]/90">
        Проект завершится большим творческим шоу с вокальными, танцевальными и
        театральными номерами, а также презентацией блогерских работ. Участники получат
        новые знания, практический опыт, дипломы и возможность дальнейшего творческого
        развития. По итогам конкурса будут отмечены наиболее яркие и перспективные юные
        артисты.
      </p>

      <div className="mt-12 rounded-2xl border border-[#e8c56b]/40 bg-[#241033] px-6 py-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#e8c56b]">
          Наша миссия
        </p>
        <p className="mt-3 text-2xl leading-snug text-[#f6efe2]">
          Открывать, развивать и продвигать новые детские таланты Армении!
        </p>
        <button
          type="button"
          onClick={scrollToApplicationForm}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-b from-[#f8e2a0] to-[#c4962a] px-8 py-3 text-lg font-bold tracking-wide text-[#2a1608] shadow-[0_0_24px_rgba(232,197,107,0.45)] hover:from-[#fff1c4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d27a]"
        >
          ПРИСОЕДИНЯЙСЯ!
        </button>
      </div>
    </section>
  );
};

export default StagesSection;
