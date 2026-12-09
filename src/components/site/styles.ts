/** Shared Tailwind class sets used across the site. */

/** Secondary text: 50% in dark, 60% in light (light needs a touch more contrast). */
export const dim = "opacity-50 light:opacity-60";

/** Faded until hovered or focused. */
export const quiet =
  "opacity-50 transition duration-500 hover:opacity-100 focus-visible:opacity-100";

const pillBase =
  "inline-block rounded-lg border border-stone-700 text-xs light:border-stone-300";

export const pill = `${pillBase} px-2.5 py-1.5`;
export const pillSmall = `${pillBase} px-2 py-0.5 leading-normal`;

export const underlineOnHover =
  "underline-offset-4 hover:underline focus-visible:underline";

/** Hairline divider colour. */
export const rule = "border-stone-100/14 light:border-stone-900/12";
