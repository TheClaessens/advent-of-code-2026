import { lines } from "../../utils/index.ts";

const WAYPOINTS = `roygbv`;

const deriveDistanceBetweenPoints = (position: number, destination: number, length: number) => {
  if (position >= destination) {
    return (length - position) + destination
  }
  
  return destination - position
}

const calculateDistanceForEntireProgram = (program: string[]) => {
  let position = 0;

  return program.reduce<number>((acc, code) => {
    let destination = WAYPOINTS.indexOf(code);
    const delta = deriveDistanceBetweenPoints(position, destination, WAYPOINTS.length)

    position = destination

    return acc + delta;
  }, 0)
}
export function part1(input: string) {
  
  const program = input.split('');
  return calculateDistanceForEntireProgram(program)
}

const findBestInstruction = (program: string[], index: number) => {

}


export function part2(input: string) {
  const program = input.split('');
  // i give up
}
