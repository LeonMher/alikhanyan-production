const Hero = () => {
  return (
    <section aria-label="Астхери Горцаран">
      <div className="relative min-h-[70vh] w-full md:min-h-[78vh]">
        <img
          src="/astgheri-gorcaran/banner-city.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120816] via-transparent to-black/25" />
        <div className="relative z-10 flex min-h-[70vh] items-center justify-center px-4 pt-20 md:min-h-[78vh]">
          <img
            src="/astgheri-gorcaran/logo.jpg"
            alt="Астхери Горцаран — детский продюсерский центр"
            className="w-[min(92vw,560px)]"
          />
        </div>
      </div>
      <p className="relative z-10 -mt-10 px-6 pb-4 text-center text-2xl font-semibold text-[#f3d27a] sm:text-3xl">
        Здесь мечты становятся проектами!
      </p>
    </section>
  );
};

export default Hero;
