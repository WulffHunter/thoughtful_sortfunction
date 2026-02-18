enum Stack {
  STANDARD = "STANDARD",
  SPECIAL = "SPECIAL",
  REJECTED = "REJECTED",
}

const BULKY_MIN = 1000000;
const BULKY_SIDE_MIN = 150;
const HEAVY_MIN = 20;

function sort(width: number, height: number, length: number, mass: number) {
  if ([width, height, length, mass].some((val) => val < 0)) {
    throw new Error("Invalid arg passed in!");
  }

  let bulky = false,
    heavy = false;
  if (
    [width, height, length].some((side) => side >= BULKY_SIDE_MIN) ||
    width * length * height >= BULKY_MIN
  ) {
    bulky = true;
  }

  if (mass >= HEAVY_MIN) {
    heavy = true;
  }

  if (bulky && heavy) {
    return Stack.REJECTED;
  }

  if (bulky || heavy) {
    return Stack.SPECIAL;
  }

  return Stack.STANDARD;
}

let correctCount = 0,
  testCount = 0;
function test(
  vals: [number, number, number, number],
  returnVal: Stack | undefined,
) {
  testCount++;
  let result = undefined;
  try {
    result = sort(...vals);
  } catch (e) {
    result = undefined;
  }

  if (result === returnVal) {
    correctCount++;
  }

  console.log(
    `Sorting values: ${vals}, expected: ${returnVal || "ERROR"}, got: ${returnVal || "ERROR"}`,
  );
}

console.log(
  "Skipping tests for non-numeric values as TypeScript should prevent those",
);
test([-1000, 1, 1, 0], undefined);
test([1, -1000, 1, 0], undefined);
test([1, 1, -1000, 0], undefined);
test([0, 0, 0, 0], Stack.STANDARD);
test([1, 1, 1, 1], Stack.STANDARD);
test([149, 0, 0, 0], Stack.STANDARD);
test([0, 149, 0, 0], Stack.STANDARD);
test([0, 0, 149, 0], Stack.STANDARD);
test([0, 0, 0, 19], Stack.STANDARD);
test([99, 99, 99, 0], Stack.STANDARD);
test([0, 0, 149, 19], Stack.STANDARD);
test([99, 99, 99, 19], Stack.STANDARD);
test([150, 0, 0, 0], Stack.SPECIAL);
test([0, 150, 0, 0], Stack.SPECIAL);
test([0, 0, 150, 0], Stack.SPECIAL);
test([0, 0, 0, 20], Stack.SPECIAL);
test([151, 0, 0, 0], Stack.SPECIAL);
test([0, 151, 0, 0], Stack.SPECIAL);
test([0, 0, 151, 0], Stack.SPECIAL);
test([0, 0, 0, 21], Stack.SPECIAL);
test([100, 100, 100, 0], Stack.SPECIAL);
test([100, 100, 100, 19], Stack.SPECIAL);
test([200, 200, 200, 0], Stack.SPECIAL);
test([200, 200, 200, 19], Stack.SPECIAL);
test([150, 0, 0, 20], Stack.REJECTED);
test([0, 150, 0, 20], Stack.REJECTED);
test([0, 0, 150, 20], Stack.REJECTED);
test([100, 100, 100, 20], Stack.REJECTED);
console.log(`Passed: ${correctCount}/${testCount}`);
