export const destinationGridClassName =
  "grid auto-rows-45 grid-cols-2 gap-3 sm:auto-rows-52.5 lg:auto-rows-55 lg:grid-cols-3 lg:gap-4";

const layouts = [
  "col-span-2",
  "lg:row-span-2",
  "",
  "",
  "lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
  "",
];

export const destinationGridLimit = layouts.length;

export function getDestinationCardClassName(index: number, count: number) {
  const expandLastCard = count > 1 && count % 2 === 0 && index === count - 1;
  const layout = expandLastCard
    ? "col-span-2 lg:col-span-1"
    : (layouts[index] ?? "");

  return `h-full min-h-0 ${layout}`;
}