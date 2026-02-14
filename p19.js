function CheckTriangleType(a,b,c){
let sides = [a,b,c];
// Check Right-angle Triangle
   let LongestSide = Math.max(...sides);
   const restSides = sides.filter(side => side !== LongestSide );
if (restSides[0]**2 + restSides[1]**2 === LongestSide**2) {
  return "Right-Angle Triangle"
}
// other triangles
  if ( a == b && b == c) {
    return "Equilateral";
  } else if (a == b || b == c || c == a) {
    return "Isosceles";
  } else {
   return "Scalene" ;
}
}
// Test function with expected results
function testTriangleFunction() {
    const testCases = [
        { sides: [3, 4, 5], expected: "Right-Angle Triangle" },
        { sides: [5, 5, 5], expected: "Equilateral" },
        { sides: [5, 5, 3], expected: "Isosceles" },
        { sides: [4, 6, 5], expected: "Scalene" }
    ];

    testCases.forEach(({ sides, expected }) => {
        const result = CheckTriangleType(...sides);
        const status = result === expected ? "PASS" : "FAIL";
        console.log(`Sides: ${sides.join(", ")} → ${result} | Expected: ${expected} → ${status}`);
    });
}

// Run the test
testTriangleFunction();