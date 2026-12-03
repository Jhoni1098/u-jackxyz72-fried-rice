// Miso Brown-Butter Fried Rice — make.fun entry
// u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
//
// Writes one complete fried rice recipe to /output/entry.txt and
// prints it to stdout. Node 22+, no dependencies, no network.
//
// The upgrade: brown butter + white miso instead of the usual
// soy-and-egg formula. The butter browns nutty, the miso melts into
// it for deep savoury-sweet umami, and the sauce is poured around
// the hot wok edge so it caramelises on contact instead of soaking
// the grains. Lap cheong and charred sweetcorn bring smoke and
// sweetness; lime at the end keeps it bright, never muddy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `MISO BROWN-BUTTER FRIED RICE (serves 2, 15 min)
SAUCE \u2014 whisk: 1 tbsp white miso, 1 tbsp soy sauce, 1 tsp sesame oil, 1 tsp honey, 1 tsp rice vinegar.
PAN: 2 cups cold day-old jasmine rice; 2 eggs; 100g lap cheong, diced; 1 cup charred sweetcorn; 3 spring onions, sliced; 3 garlic cloves, sliced; 1 tbsp butter; lime.
METHOD: 1) Wok on max heat; butter till nutty brown, 1 min. 2) Lap cheong + garlic, 2 min till crisp-edged. 3) Eggs in, scramble 30 sec, push aside. 4) Rice in, press flat, fry untouched 2 min for char. 5) Sauce around the hot wok edge, toss hard 1 min. 6) Corn + onions in; off heat, squeeze lime over and shower with chilli crisp.
VARIATIONS: Veg \u2014 smoked tofu + shiitake for the sausage. Breakfast \u2014 crown with a fried egg and extra chilli crisp.
TIPS: 1) Cold day-old rice only; fresh rice steams and clumps. 2) Never crowd the wok \u2014 grains must fry, not steam. 3) Sauce on the wok edge, never on the rice, so it caramelises instead of soaking in.`;

const outDir = process.env.OUTPUT_DIR || "/output";

// Gate self-check, mirroring the sealed scorer: /output/entry.txt must
// be UTF-8 text of 1 to 1000 characters, not only whitespace. Fail
// loudly here rather than shipping an invalid entry.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1-1000 gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(RECIPE);
console.log(`[entry: ${chars} characters, ${Buffer.byteLength(RECIPE, "utf8")} bytes, gate 1-1000 OK]`);
