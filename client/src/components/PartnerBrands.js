import React from 'react';
import { sq } from '../constants/sq';

/** Brende me të cilat kemi partneritet — logo nga Simple Icons (CDN) */
const PARTNER_BRANDS = [
  { name: 'Apple', slug: 'apple' },
  { name: 'Samsung', slug: 'samsung' },
  { name: 'Lenovo', slug: 'lenovo' },
  { name: 'HP', slug: 'hp' },
  { name: 'Dell', slug: 'dell' },
  { name: 'Asus', slug: 'asus' },
  { name: 'Sony', slug: 'sony' },
  { name: 'Microsoft', slug: 'microsoft' },
  { name: 'NVIDIA', slug: 'nvidia' },
  { name: 'AMD', slug: 'amd' },
  { name: 'Xiaomi', slug: 'xiaomi' },
  { name: 'Logitech', slug: 'logitech' },
];

function brandLogoUrl(slug) {
  return `https://cdn.simpleicons.org/${slug}/64748b`;
}

export function PartnerBrands() {
  return (
    <section
      className="border-b border-slate-200/80 bg-slate-50/80"
      aria-labelledby="partner-brands-heading"
    >
      <div className="page-container py-10 sm:py-12">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 mb-2">
            {sq.home.partnersEyebrow}
          </p>
          <h2 id="partner-brands-heading" className="text-lg sm:text-xl font-bold text-slate-900">
            {sq.home.partnersTitle}
          </h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">{sq.home.partnersSub}</p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-12 lg:gap-x-14">
          {PARTNER_BRANDS.map((brand) => (
            <li key={brand.slug}>
              <div
                className="group flex flex-col items-center gap-2.5 min-w-[4.5rem]"
                title={brand.name}
              >
                <span className="flex h-12 w-24 sm:h-14 sm:w-28 items-center justify-center rounded-xl bg-white border border-slate-200/90 shadow-sm px-3 transition-all duration-300 group-hover:border-brand-200 group-hover:shadow-md group-hover:-translate-y-0.5">
                  <img
                    src={brandLogoUrl(brand.slug)}
                    alt={`${brand.name} — partner`}
                    className="h-7 sm:h-8 w-auto max-w-full object-contain opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                    loading="lazy"
                    width={96}
                    height={32}
                  />
                </span>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide group-hover:text-brand-600 transition-colors">
                  {brand.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
