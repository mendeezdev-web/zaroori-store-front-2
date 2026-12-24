// Age and use notices for the girls' shop, worked out from a product's name and department, and the ages a
// catalogue description suggests. Pure and safe on the client, so it can be tested without a database.
// The notices are deliberately cautious. They are not a safety certificate for any product.

export type Safety = { adult: boolean; notes: string[] };

export const NOTES = {
  adult: "For adults. Keep out of children's reach.",
  patch: "Patch test first: try a little on your inner arm and wait 24 hours. Stop if it stings or turns red.",
  wax: "Do not use on broken, sunburnt or irritated skin.",
  eyes: "Use with care near the eyes.",
  sharp: "Has sharp parts. Children should use it only with an adult.",
  blade: "Sharp blade or tip. Handle with care.",
  small: "Small parts: keep away from children under 3 (choking risk).",
  electric: "Uses electricity: keep away from water. Children should use it only with an adult.",
} as const;

const ADULT = /\bwax|\brazors?\b|dermaplan|eyelash curler|cuticle (nipper|cutter)|blackhead (remover|extractor)|\bhair dye\b/i;
const BLADE = /\brazors?\b|dermaplan|cuticle (nipper|cutter)|blackhead (remover|extractor)/i;
// Things that go on the skin or hair. Tools and containers that only share a word with them are left out.
const SKIN = /\bwax|(nose|blackhead) strips?|(pimple|gel|eye) patch(es)?\b|\bmasks?\b|\bbalm\b|\bgloss\b|\btint\b|lipstick|lip oil|\bblush\b|mascara|eyeshadow|brow gel|\bcream\b|lotion|moisturi[sz]|cleanser|cleansing|face wash|body wash|hand wash|micellar|sunscreen|petroleum jelly|shampoo|conditioner|\bserum\b|hair oil|deodorant|\bspray\b|\bwipes\b|nail (colou?r|coat|remover|wraps?)|play colou?r|press-?ons?\b|adhesive tab|skin minis/i;
const TOOL = /\b(brush(es)?|combs?|case|pouch|bag|holder|applicator|spatula|organi[sz]er|mat|mirror|caps?|headband|puffs?|sponges?|guard|rack|pads?|gloves?|socks|sleep mask|eye mask)\b/i;
const SHARP = /\bclippers?\b|stapler|sharpener|geometry set|cutlery|tweezers|scissors|manicure (\w+ )?(kit|set)|brow (shaping )?set/i;
const SMALL = /\bbeads?\b|beaded|bracelets?\b|necklaces?\b|\brings?\b|earrings?\b|anklet|pendant|charms?\b|key ?(chain|ring)|mini (\w+ )?clips?\b|snap (hair )?clips?\b|mini rectangular claw|bobby pins?|rubber (hair )?bands?|mini eraser|\bgems?\b|clicker|pop bubble|pom-?pom|diamond[- ]art/i;
const SMALL_DEPARTMENTS = new Set(["Jewelry & Charms", "Fun & Fidgets"]);
/** Displays, trays and cloths sit beside small pieces but are not small pieces. */
const HOLDS = /\b(stand|tray|cloth|organi[sz]er|holder|pouch|display)\b/i;
const ELECTRIC = /electric|rechargeable|battery|\busb\b|straightener|hair ?dryer|curling iron/i;

export function safetyNotes(name: string, category: string): Safety {
  const adult = ADULT.test(name);
  const notes: string[] = [];
  if (adult) notes.push(NOTES.adult);
  if (BLADE.test(name) || SHARP.test(name)) notes.push(adult ? NOTES.blade : NOTES.sharp);
  if (/eyelash curler/i.test(name)) notes.push(NOTES.eyes);
  if (SKIN.test(name) && !TOOL.test(name)) notes.push(NOTES.patch);
  if (/\bwax/i.test(name)) notes.push(NOTES.wax);
  if (!adult && (SMALL.test(name) || SMALL_DEPARTMENTS.has(category)) && !HOLDS.test(name)) notes.push(NOTES.small);
  if (ELECTRIC.test(name)) notes.push(NOTES.electric);
  return { adult, notes };
}

export type Ages = readonly [from: number, to: number];

/** "Suggested for ages 8 to 16." in a description, as [8, 16]. Null when it names no ages. */
export function agesFrom(description: string | null | undefined): Ages | null {
  const found = /\bages?\s+(\d{1,2})\s*(?:to|-|–)\s*(\d{1,2})\b/i.exec(description ?? "");
  if (!found) return null;
  const from = Number(found[1]);
  const to = Number(found[2]);
  return from <= to ? [from, to] : null;
}

/** The age groups the shop can be narrowed to. */
export const AGE_BANDS = [
  { key: "8", label: "Age 8 to 9", from: 8 },
  { key: "10", label: "Age 10 to 12", from: 10 },
  { key: "13", label: "Age 13 to 16", from: 13 },
] as const;

/** Suits the youngest of the group, so nothing suggested for older children slips in. */
export function fitsAge(ages: Ages | null | undefined, from: number): boolean {
  return !!ages && ages[0] <= from && ages[1] >= from;
}
