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
    const rightDist = nextIdx > currIdx ? nextIdx - currIdx : (6 - currIdx) + nextIdx 
    const leftDist = nextIdx < currIdx ? currIdx - nextIdx : currIdx + (6 - nextIdx)
    return rightDist > leftDist ? leftDist : rightDist
}

//function passes currentLetter and nextLetter to nextNode() then uses output to calculate distance and add it to distanceTraveled
const distance = (currentLetter, nextLetter) => {
    if(currentLetter == nextLetter){
        distanceTraveled += 6
        return null
    }
    nextNode(currentLetter, nextLetter)
}

const main = (startLetter="r") => {
    for(let i = 0; i < input.length; i++){

        pos = i
    }
}