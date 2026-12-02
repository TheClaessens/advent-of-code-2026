import { lines } from "../../utils/index.ts";

const WAYPOINTS = `roygbv`;
const deriveDistanceBetweenPoints = (position: number, destination: number, length: number) => {
  if (position >= destination) {
    return (length - position) + destination
  }
  
  return destination - position
}
export function part1(input: string) {
  
  const program = input.split('');
  let position = 0;
  
  const distance = program.reduce<number>((acc, code) => {
    let destination = WAYPOINTS.indexOf(code);
    const delta = deriveDistanceBetweenPoints(position, destination, WAYPOINTS.length)

    position = destination

    return acc + delta;
  }, 0)

  return distance;
}

export function part2(input: string) {
  const program = input.split('');
  // GO THROUGH THE PROGRAM
  // FOR EACH POSITION, FIND THE LARGEST DISTANCE FROM ALL REMAINING PROGRAM POSITIONS
  // INSERT THAT POSITION AT THE NEXT CHARACHTER, THEN REDO THE CALCULATION

  // we know that for the current digit, if we find the same digit, it should always be used

  // step 1
  const possible_positions = WAYPOINTS.split('')

  // step 2
  let currIndex = 0

  // step 3
  for (currIndex; currIndex++; currIndex < WAYPOINTS.length) {
    const char = program.slice(0, 1)[0]; // we pull the char out of the array
    if (possible_positions.find((p) => p === char)) {
      program.findIndex
    }
  }
  return ;
}
