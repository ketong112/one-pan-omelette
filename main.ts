import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `GOLDEN TOMATO-BUTTER OMELETTE - one pan, 10 min.

NEED: 3 large eggs, 1 tbsp water, 1/4 tsp salt, pinch pepper, 15g butter, 6 cherry tomatoes halved, 1 tsp vinegar, 1/2 tsp sugar, 25g mozzarella, 1 tbsp chives.

1. Whisk eggs, water, salt, pepper 20 sec until just combined.
2. Melt butter in a 20cm non-stick pan, medium heat, 1 min, until foaming.
3. Add tomatoes, vinegar, sugar; cook 2 min until jammy. Set half aside.
4. Pour in eggs, medium-low heat. After 30 sec, drag a spatula through the curds every 10 sec, 1 min.
5. While the top is glossy, scatter mozzarella and the tomatoes, fold, slide onto a plate. Rest 30s.

VARIATIONS: (1) Spicy 'nduja & honey - swap tomatoes for 1 tbsp 'nduja and honey. (2) Green herb & goat cheese - swap mozzarella for 25g goat cheese; add basil, parsley, dill.

TIPS: (1) Cold water, not milk, keeps eggs light. (2) Take the pan off the heat 30 sec early - residual heat finishes it. (3) Fold while the centre is glossy: that shine is custard, not raw egg.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-1000 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and re-check the gate on what was actually written.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY || written.trim().length === 0) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
