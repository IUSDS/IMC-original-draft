export default function IntroLifestyleSection() {
  return (
    <section className="bg-brand-white py-20 md:py-28 px-6">
      <div className="mx-auto text-center">
        <h2 className="text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight tracking-wide mb-6 md:mb-8">
          Travel That Reflects Your Lifestyle
        </h2>
        <p className="max-w-2xl mx-auto text-brand-blue/70 text-md md:text-lg leading-relaxed mb-10 md:mb-12">
          At Indian Motor Club, we provide a refined transportation experience
          that matches the quality of your life. Our professional chauffeurs
          ensure you arrive on time and in exceptional corporate comfort,
          private functions, or evening out.
        </p>
        <a
          href="/contact"
          className="inline-block bg-brand-blue text-brand-white text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-brand-blue/90 transition-colors motion-reduce:transition-none"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
