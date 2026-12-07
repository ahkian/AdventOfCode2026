//Starting at a red waypoint, what distance would the program cause the robot to travel?
const input = "ygrvvrygryygggroogvyvygyryvvrygyvorooovggrovvyggyooggyvygrygyryoyygryryrygogrorygyrgygogvrggrogyyvgorggoggrryrrgrgyyrrogyrygryyvyyrygvoroyyrrygryyooyrygyyryoyvgyyrvgvrygggvyoggvgyogrvgyyvvgoygyggvrgvvrryyyggyryvyvovyggroyryyyogrryygygyrgyyvgvggggrvyorrrvyyygoryrgogyyyrryyoyoyvryoyooyrgyoorrggyggyyoggyoggogvyggrgoovyygyrygoygygyvvrgrrvrgrgrvgvyoyygrogovryygoygygvyggggrvyrgrgggyyryryyyyryvygrgrrorgoyyrorvgygggoryyoyrryrggyvoggrrgyyoyggoyyyyorrgoygoogyryrvryvggygrgrrggyyrrgorygrgyyyyvyvrryrogyvgrvvryggvgyogryyvoggvyyryrgorrorryrgrrgvygorrrvyrgyyoyyogyyoggvyvgrgoovrryrrrroyoygyygvvgrvyorrgvgyvyvgyrrrryrgyogyogyoyryvyoyvyryyggorryrrvygyvyyygroygrvggyrrgyvyyrrrgvrrggyyvggvgrorrryorvrgrgyvryoorygoygoyyrvvgryyyryyryggvvvrrvgogyryorogrgrrrrryoygyyyrrgrryyyvvgvrorgyvgyvyogryryyrvgyyrgyovygyvrgryggggyggyyrgggggoyyyygrrgryryyyvryorygyvvgrgrgvgogyygyvyryryyogggryyrrygygyygvgrryvorryoygyooryorrrgoyyyvoyyvgvryygrygvoygvyryyvyygggyvoorgogygyrorvvrrrryryggyyogrvvr".split("")
const order = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5
}
const length = 6
let pos = 0
let distanceTraveled = 0

//function to calculate next point i.e. forwards or backwards
const nextNode = (currentLetter, nextLetter) => {
    const currIdx = order[currentLetter]
    const nextIdx = order[nextLetter]
    const rightDist = (nextIdx - currIdx + 6) % 6
    return rightDist
}

//function passes currentLetter and nextLetter to nextNode() then uses output to calculate distance and add it to distanceTraveled
const distance = (currentLetter, nextLetter) => {
    if(currentLetter == nextLetter){
        distanceTraveled += 6
        return 6
    }
    const distanceToAdd = nextNode(currentLetter, nextLetter)
    distanceTraveled += distanceToAdd
    return distanceToAdd
}


//iterator
const main = (startLetter="r") => {
    let currentLetter = startLetter

    for(const nextLetter of input) {
        distance(currentLetter, nextLetter)
        currentLetter = nextLetter
    }
    return distanceTraveled
}

console.log("pt1: ", main())

const inputCount = {

}

const reorderInput = () => {
    for(const letter of input){
        inputCount[letter] = (inputCount[letter] ?? 0) + 1
    } 
    const bestOrder = ["r", "v", "b", "g", "y", "o"]
    const route = bestOrder.flatMap(
        color => Array(inputCount[color] ?? 0).fill(color)
    )

    let sum = 0
    let previous = "r" // hidden starting node
    for (const color of route) {
        // forward distance around the cycle; same color counts as 6, not 0
        sum += (order[color] - order[previous] + 6) % 6 || 6
        previous = color
    }

    return { route, sum }
}

const { route, sum } = reorderInput()
console.log(route.join(""))
console.log(sum)