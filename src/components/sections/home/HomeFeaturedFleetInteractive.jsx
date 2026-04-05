"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { fleetBrands } from "@/data/homeFleet";

const SHOWCASE_BACKGROUND = {
  backgroundImage:
    "linear-gradient(180deg, #FFFFFF 0%, #D9D9D9 100%), linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.68) 34%, rgba(217,217,217,0.9) 100%)",
  backgroundBlendMode: "multiply",
};

const DEFAULT_HEADING_GRADIENT =
  "linear-gradient(90deg, #173368 0%, #3A5D8F 100%)";

export default function HomeFeaturedFleetInteractive() {
  const [activeBrandId, setActiveBrandId] = useState(fleetBrands[0].id);
  const [activeModelId, setActiveModelId] = useState(
    fleetBrands[0].models[0].id
  );
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const activeBrand =
    fleetBrands.find((b) => b.id === activeBrandId) || fleetBrands[0];
  const activeModel =
    activeBrand.models.find((m) => m.id === activeModelId) ||
    activeBrand.models[0];

  function handleBrandChange(brandId) {
    const brand = fleetBrands.find((b) => b.id === brandId);
    if (!brand) return;
    setActiveBrandId(brandId);
    setActiveModelId(brand.models[0].id);
    setIsExpanded(false);
    setActiveGalleryIdx(0);
  }

  function handleModelChange(modelId) {
    setActiveModelId(modelId);
    setIsExpanded(false);
    setActiveGalleryIdx(0);
  }

  return (
    <div>
      <BrandStrip
        brands={fleetBrands}
        activeBrandId={activeBrandId}
        onBrandChange={handleBrandChange}
      />
      <ModelStrip
        models={activeBrand.models}
        activeModelId={activeModelId}
        onModelChange={handleModelChange}
      />
      {isExpanded ? (
        <ExpandedView
          brand={activeBrand}
          model={activeModel}
          galleryIdx={activeGalleryIdx}
          onGalleryChange={setActiveGalleryIdx}
          onClose={() => setIsExpanded(false)}
        />
      ) : (
        <VehicleShowcase
          brand={activeBrand}
          model={activeModel}
          onExpand={() => setIsExpanded(true)}
        />
      )}
    </div>
  );
}

function getTitleParts(brandName, displayName, fallbackModelName) {
  const escapedBrand = brandName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const remainder = displayName
    .replace(new RegExp(`^${escapedBrand}\\s*`, "i"), "")
    .trim();

  return {
    brandLine: brandName.toUpperCase(),
    modelLine: (remainder || fallbackModelName || displayName).toUpperCase(),
  };
}

function getHeadingGradientStyle(gradient) {
  return {
    backgroundImage: gradient || DEFAULT_HEADING_GRADIENT,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  };
}

/* ─── BrandLogo ─────────────────────────────────────────────────────────────── */

function BrandLogo({
  src,
  name,
  sizeClass = "w-14 h-16 md:w-24 md:h-[4.5rem]",
  fallbackClass = "w-20 text-[11px]",
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={[
          "font-bellefair text-brand-blue tracking-[0.18em] uppercase text-center leading-tight block",
          fallbackClass,
        ].join(" ")}
      >
        {name}
      </span>
    );
  }

  return (
    <div className={["relative", sizeClass].join(" ")}>
      <Image
        src={src}
        alt={name}
        fill
        sizes="120px"
        className="object-contain"
        onError={() => setImgError(true)}
      />
    </div>
  );
}

/* ─── BrandStrip ────────────────────────────────────────────────────────────── */

function BrandStrip({ brands, activeBrandId, onBrandChange }) {
  return (
    <div className="w-full border-t border-b border-brand-gray-100">
      <div className="overflow-x-auto scrollbar-none">
        <div className="flex items-center justify-center gap-14 md:gap-8 lg:gap-20 px-8 py-12 min-w-max mx-auto">
          {brands.map((brand, index) => {
            const isActive = brand.id === activeBrandId;
            return (
              <div key={brand.id} className="flex items-center gap-8 lg:gap-20">
                {index > 0 && (
                  <div
                    className="h-14 w-px bg-brand-blue/30 flex-shrink-0"
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  onClick={() => onBrandChange(brand.id)}
                  aria-pressed={isActive}
                  aria-label={`Select ${brand.name}`}
                  className={[
                    "flex-shrink-0 flex flex-col items-center gap-1",
                    "transition-all duration-500 cursor-pointer motion-reduce:transition-none",
                    isActive
                      ? "opacity-100 sm:scale-150"
                      : "opacity-40 scale-90 hover:opacity-60 hover:scale-150",
                  ].join(" ")}
                >
                  <BrandLogo src={brand.logo} name={brand.name} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── ModelStrip ────────────────────────────────────────────────────────────── */

function ModelStrip({ models, activeModelId, onModelChange }) {
  return (
    <>
      <div className="hidden md:block w-full border-b border-white/60 bg-[#173368] px-3 lg:px-4 py-0.5">
        <div className="flex items-stretch overflow-x-auto scrollbar-none gap-0.5 lg:gap-1">
          {models.map((model) => {
            const isActive = model.id === activeModelId;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => onModelChange(model.id)}
                aria-pressed={isActive}
                className={[
                  "group relative isolate flex-1 min-w-[180px] lg:min-w-[220px] h-11 lg:h-12 px-7 lg:px-8",
                  "text-center text-[12px] lg:text-[13px] font-medium tracking-[0.12em] uppercase text-white",
                  "transition-all duration-300 focus:outline-none",
                  isActive
                    ? "translate-y-[1px]"
                    : "hover:-translate-y-0.5",
                ].join(" ")}
              >
                <span
                  className={[
                    "absolute inset-0 transition-all duration-300",
                    isActive ? "" : "",
                  ].join(" ")}
                />
                <span className="pointer-events-none absolute inset-y-0 right-[1px] top-[1px] w-px bg-white/70 origin-top rotate-[39deg]" />
                <span className="pointer-events-none absolute inset-y-0 left-0 w-px " />
                <span className="relative z-10 flex h-full items-center justify-center whitespace-nowrap">
                  {model.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="md:hidden w-full bg-[#173368] px-5 py-4">
        <p className="text-[9px] tracking-[0.22em] uppercase text-white/55 font-semibold mb-2">
          Select Model
        </p>
        <div className="relative">
          <select
            value={activeModelId}
            onChange={(e) => onModelChange(e.target.value)}
            className="w-full bg-white/10 border border-white/20 text-white text-[11px] tracking-[0.12em] uppercase py-3 px-3 rounded-xl appearance-none focus:outline-none"
          >
            {models.map((model) => (
              <option
                key={model.id}
                value={model.id}
                className="text-brand-blue bg-white"
              >
                {model.name}
              </option>
            ))}
          </select>
          <div
            className="pointer-events-none absolute inset-y-0 right-3 flex items-center"
            aria-hidden="true"
          >
            <svg
              className="w-4 h-4 text-white/60"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── VehicleShowcase ───────────────────────────────────────────────────────── */

function VehicleShowcase({ brand, model, onExpand }) {
  const title = useMemo(
    () => getTitleParts(brand.name, model.displayName, model.name),
    [brand.name, model.displayName, model.name]
  );
  const headingStyle = useMemo(
    () => getHeadingGradientStyle(model.headingGradient),
    [model.headingGradient]
  );

  return (
    <div className="w-full" style={SHOWCASE_BACKGROUND}>
      <div className="md:hidden flex flex-col px-5 py-6 gap-5">
        <div className="rounded-[28px] border border-white/70 bg-[linear-gradient(180deg,rgba(37,67,105,0.12)_0%,rgba(255,255,255,0.96)_100%)] shadow-[0_22px_45px_rgba(14,35,69,0.08)] px-5 py-6">
          <div className="flex justify-center mb-3">
            <BrandLogo
              src={brand.logo}
              name={brand.name}
              sizeClass="w-16 h-16"
              fallbackClass="w-24 text-[13px]"
            />
          </div>
          <div className="h-px w-full bg-[#C7CED8] mb-4" />
          <h4 className="text-center text-[#111827] text-[24px] font-normal uppercase tracking-[0.06em] mb-5">
            Key Highlights
          </h4>
          <ul className="space-y-3">
            {model.highlights.map((highlight) => (
              <li
                key={highlight}
                className="text-[#374151] text-[15px] leading-[1.6] text-center"
              >
                {highlight}
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onExpand}
              className="flex-1 py-3 text-[10px] tracking-[0.14em] uppercase font-semibold bg-brand-blue text-white hover:bg-brand-blue-700 transition-colors duration-200 rounded-2xl"
            >
              View Details
            </button>
            <button
              type="button"
              className="flex-1 py-3 text-[10px] tracking-[0.14em] uppercase font-semibold bg-brand-blue text-white hover:bg-brand-blue-700 transition-colors duration-200 rounded-2xl"
            >
              Book Now
            </button>
          </div>
        </div>

        <div
          className="relative min-h-[320px] rounded-[28px] overflow-hidden bg-no-repeat bg-contain bg-bottom"
          style={{
            backgroundImage: `url(${model.vehicleImage})`,
            backgroundPosition: "center bottom",
          }}
        >
          <div className="relative z-10 px-2 pt-2">
            <h3
              className="font-bellefair text-[32px] sm:text-[38px] uppercase leading-[0.92] tracking-[0.03em] text-left max-w-[10ch] text-transparent bg-clip-text"
              style={headingStyle}
            >
              <span className="block">{title.brandLine}</span>
              <span className="block mt-1">{title.modelLine}</span>
            </h3>
          </div>
          <div className="absolute bottom-3 right-0 left-0 flex justify-end px-2 z-10">
            <button
              type="button"
              onClick={onExpand}
              className="text-[10px] tracking-[0.15em] uppercase font-semibold bg-brand-blue text-white px-6 py-2.5 hover:bg-brand-blue-700 transition-colors duration-200 rounded-full"
            >
              View Gallery
            </button>
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-stretch min-h-[500px] lg:min-h-[540px]">
        <div className="w-[35%] xl:w-[34%] pl-10 lg:pl-16 pr-3 lg:pr-4 py-7 lg:py-8 flex">
          <div className="w-full rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,rgba(37,67,105,0.14)_0%,rgba(255,255,255,0.96)_100%)] shadow-[0_26px_55px_rgba(16,32,64,0.08)] px-9 lg:px-10 py-8 lg:py-9 flex flex-col items-center">
            <BrandLogo
              src={brand.logo}
              name={brand.name}
              sizeClass="w-20 h-24 lg:w-24 lg:h-28"
              fallbackClass="w-28 text-[15px]"
            />
            <div className="w-full border-t border-[#C6CDD6] mt-5 mb-4" />
            <p className="text-[#111827] text-[24px] lg:text-[26px] font-normal uppercase tracking-[0.06em] text-center mb-7">
              Key Highlights
            </p>
            <ul className="space-y-4 flex-1 w-full">
              {model.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="text-[#374151] text-[17px] lg:text-[18px] leading-[1.55] text-center"
                >
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="flex gap-3 mt-8 w-full">
              <button
                type="button"
                onClick={onExpand}
                className="flex-1 py-3.5 text-[10px] tracking-[0.14em] uppercase font-semibold bg-brand-blue text-white hover:bg-brand-blue-700 transition-colors duration-200 rounded-[18px]"
              >
                View Details
              </button>
              <button
                type="button"
                className="flex-1 py-3.5 text-[10px] tracking-[0.14em] uppercase font-semibold bg-brand-blue text-white hover:bg-brand-blue-700 transition-colors duration-200 rounded-[18px]"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="relative w-[65%] xl:w-[66%] overflow-hidden px-4 lg:px-6 xl:px-8 py-7 lg:py-8">
          <div
            className="relative h-full min-h-[440px] lg:min-h-[480px] bg-no-repeat"
            style={{
              backgroundImage: `url(${model.vehicleImage})`,
              backgroundSize: "min(96%, 780px) auto",
              backgroundPosition: "right bottom",
            }}
          >
            <div className="relative z-10 pt-2 lg:pt-4 pl-2 lg:pl-4 max-w-[620px]">
              <h3
                className="font-bellefair uppercase leading-[0.92] tracking-[0.035em] text-left text-[56px] lg:text-[68px] xl:text-[76px] text-transparent bg-clip-text"
                style={headingStyle}
              >
                <span className="block">{title.brandLine}</span>
                <span className="block mt-1">{title.modelLine}</span>
              </h3>
            </div>
            <div className="absolute bottom-4 right-0 z-10 pr-2 lg:pr-4">
              <button
                type="button"
                onClick={onExpand}
                className="text-[10px] tracking-[0.15em] uppercase font-semibold bg-brand-blue text-white px-8 py-3 hover:bg-brand-blue-700 transition-colors duration-200 rounded-full"
              >
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── ExpandedView ──────────────────────────────────────────────────────────── */

function ExpandedView({ brand, model, galleryIdx, onGalleryChange, onClose }) {
  const headingStyle = useMemo(
    () => getHeadingGradientStyle(model.headingGradient),
    [model.headingGradient]
  );

  return (
    <div className="w-full bg-fleet-showcase">
      <div className="px-6 lg:px-10 pt-5 pb-2">
        <button
          type="button"
          onClick={onClose}
          className="text-[10px] tracking-[0.14em] uppercase text-brand-blue/60 hover:text-brand-blue font-semibold flex items-center gap-1.5 transition-colors duration-150"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Overview
        </button>
      </div>

      <div className="px-6 lg:px-10 pb-5 border-b border-brand-gray-100/60">
        <h3
          className="font-bellefair text-center text-[34px] sm:text-[42px] lg:text-[56px] uppercase leading-[0.95] tracking-[0.03em] text-transparent bg-clip-text"
          style={headingStyle}
        >
          {model.displayName}
        </h3>
      </div>

      <div className="px-6 lg:px-10 py-6 lg:py-8">
        <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:items-stretch gap-8 lg:gap-10">
          <div className="order-1 lg:order-1">
            <div className="flex h-full flex-col">
              <p className="text-[11px] tracking-[0.2em] uppercase font-bold text-brand-blue text-center lg:text-left mb-5 lg:mb-6">
                {brand.name}
              </p>

              <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] lg:min-h-0 rounded-[24px] bg-white/40 border border-white/60 overflow-hidden">
                <Image
                  src={model.gallery[galleryIdx]}
                  alt={`${model.displayName} — gallery image ${galleryIdx + 1}`}
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-contain object-center p-4 sm:p-6 lg:p-8 transition-opacity duration-200"
                />
              </div>

              <div className="flex flex-wrap justify-center gap-4 mt-5 lg:mt-6">
                {model.gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => onGalleryChange(idx)}
                    aria-label={`View gallery image ${idx + 1}`}
                    aria-pressed={galleryIdx === idx}
                    className={[
                      "relative w-[96px] h-[68px] sm:w-[118px] sm:h-[82px] lg:w-[132px] lg:h-[92px] flex-shrink-0 overflow-hidden rounded-[16px] border-2 shadow-[0_12px_28px_rgba(15,23,42,0.12)] transition-all duration-200",
                      galleryIdx === idx
                        ? "border-brand-blue opacity-100 scale-[1.02]"
                        : "border-white/70 opacity-70 hover:opacity-100 hover:-translate-y-0.5",
                    ].join(" ")}
                  >
                    <Image
                      src={src}
                      alt={`${model.displayName} thumbnail ${idx + 1}`}
                      fill
                      sizes="132px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="order-2 lg:order-2">
            <div className="h-full border-t lg:border-t-0 lg:border-l border-brand-gray-100/50 pt-8 lg:pt-0 lg:pl-10 xl:pl-12 flex flex-col justify-center">
              <p className="text-brand-blue-700 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.75] mb-7">
                {model.description}
              </p>

              <p className="text-[10px] tracking-[0.22em] uppercase font-bold text-brand-blue mb-5">
                Performance &amp; Specifications
              </p>

              <dl className="space-y-3.5 mb-8">
                {model.specs.map((spec) => (
                  <div key={spec.key} className="flex items-start gap-3 sm:gap-4">
                    <dt className="text-[9px] sm:text-[10px] tracking-[0.16em] uppercase font-bold text-brand-blue flex-shrink-0 w-28 sm:w-32 pt-0.5">
                      {spec.key}
                    </dt>
                    <dd className="text-[12px] sm:text-[13px] lg:text-[14px] text-brand-blue-700 leading-[1.6] tracking-wide">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div>
                <button
                  type="button"
                  className="bg-brand-blue text-white text-[11px] tracking-[0.18em] uppercase font-semibold px-10 py-3.5 hover:bg-brand-blue-700 transition-colors duration-200 rounded-full"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
