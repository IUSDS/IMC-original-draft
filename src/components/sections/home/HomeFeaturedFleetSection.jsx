import HomeFeaturedFleetInteractive from "@/components/sections/home/HomeFeaturedFleetInteractive";

export default function HomeFeaturedFleetSection() {
  return (
    <section className="w-full" aria-label="Featured Fleet">
      <div className="flex flex-col items-center px-4 pt-16 pb-10">
        <h2 className="font-bellefair text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[0.08em] text-brand-blue text-center">
          Featured Fleet
        </h2>
        <div className="mt-6 mx-auto h-px w-20 bg-brand-gray-100" />
      </div>
      <HomeFeaturedFleetInteractive />
    </section>
  );
}
