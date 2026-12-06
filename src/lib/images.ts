/**
 * TEMPORARY STOCK IMAGERY — Wikimedia Commons, used for layout preview only.
 *
 * Replace with the client's own photography before launch. These images do
 * not show Samarthya's facilities, products or operations, and must never be
 * captioned as if they do. Most licences (CC BY-SA) require visible credit —
 * see /credits, linked from the footer.
 */

export type StockImage = {
  src: string;
  alt: string;
  credit: { author: string; license: string; licenseUrl: string | null; source: string };
};

const dir = "/images/stock";

export const images = {
  coconutCracked: {
    src: `${dir}/coconut-cracked.jpg`,
    alt: "A whole brown coconut beside a coconut cracked open to show its white flesh",
    credit: { author: "Ivar Leidus", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Coconuts_-_single_and_cracked_open.jpg" },
  },
  coconutFarm: {
    src: `${dir}/coconut-farm.jpg`,
    alt: "Rows of tall coconut palms over green undergrowth on a coconut farm",
    credit: { author: "Ranjithsiji", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Coconut_Tree_Farm.JPG" },
  },
  huskDark: {
    src: `${dir}/husk-dark.jpg`,
    alt: "Three pieces of fibrous coconut husk on a dark stone surface",
    credit: { author: "Vis M", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Coconut_husk.jpg" },
  },
  coirFibre: {
    src: `${dir}/coir-fibre.jpg`,
    alt: "Close-up of loose, tangled golden-brown coir fibre",
    credit: { author: "Fotokannan", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Coir_fibery.jpg" },
  },
  huskPile: {
    src: `${dir}/husk-pile.jpg`,
    alt: "A large pile of dried coconut husks gathered outdoors",
    credit: { author: "Vis M", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Coconut_husks_in_Kerala.jpg" },
  },
  huskMacro: {
    src: `${dir}/husk-macro.jpg`,
    alt: "Macro view of the dry fibrous inner surface of a coconut husk",
    credit: { author: "ChimaBee", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Dry_coconut_husk.jpg" },
  },
  plantNursery: {
    src: `${dir}/plant-nursery.jpg`,
    alt: "Trays of young plants arranged in rows at an outdoor plant nursery",
    credit: { author: "GlacierNPS", license: "Public domain", licenseUrl: null, source: "https://commons.wikimedia.org/wiki/File:Glacier%27s_Native_Plant_Nursery_(51512571000).jpg" },
  },
  seedlingTrays: {
    src: `${dir}/seedling-trays.jpg`,
    alt: "Stacked seedling trays inside a greenhouse, with young seedlings growing behind",
    credit: { author: "Judgefloro", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:5904Farm_Ready_Seedling_Facility_East_West_Seed_Philippines_11.jpg" },
  },
  palmCanopy: {
    src: `${dir}/palm-canopy.jpg`,
    alt: "Looking up through the crowns of coconut palms against a blue sky",
    credit: { author: "Taha9009", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Coconut_palm_tree_plantation_under_blue_sky_in_Banyuwangi_East_Java_Indonesia.jpg" },
  },
} satisfies Record<string, StockImage>;

export type ImageKey = keyof typeof images;
