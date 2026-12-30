export let gameState = null;

// In-Game Functions
export async function startNewGame(getInput) {
    gameState = createGameState();

    const members = ["dad", "mom", "daughter", "son"];
    let question;
    // create drivers
    for (let i = 0; i < 4; i++) {
        question = `What is the ${members[i]}'s first name?`;
        let firstName = await getInput(question);
        question = `What is the ${members[i]}'s last name?`;
        let lastName = await getInput(question);
        gameState.drivers[i] = new Driver(firstName, lastName, members[i]);
        console.log(gameState.drivers[i].fullName)
    }
}

export function nextTurn() {

}

export function endGame() {
    console.log("Game over");
}

// helper functions
function createResources() {
    return {
        gas: 0,
        food: 0,
        medicine: 0,
        tires: 0,
        lights: 0,
        windshields: 0,
        games: 0,
    }
}

function createGameState() {
    return {
        carType: null,
        numDrivers: 4,
        milesLeft: 1000,
        region: null,
        totalHours: 0,
        hoursLeft: 168,
        morale: 100,
        money: 200,
        resources: createResources(),
        drivers: [],
        currentDriver: null,
        carUpgrades: [],
        gameOver: false,
    }
}

// classes
class Driver {
    firstName = null;
    lastName = null;
    fullName = null;
    energy = 100;
    member = null;
    isLowEnergy = this.energy < 50 ? true : false;
    isSick =  this.energy < 25 ? true : false;
    
    constructor(firstName, lastName, member) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.fullName = firstName + " " + lastName;
        this.member = member;
    }

    restore() {
        this.energy = 100;
    }
}

