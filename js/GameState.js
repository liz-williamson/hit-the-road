// classes
class Driver {
    firstName = null;
    lastName = null;
    energy = 100;
    member = null;
    isLowEnergy = this.energy < 50 ? true : false;
    isSick =  this.energy < 25 ? true : false;
    
    constructor(firstName, lastName, member) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.member = member;
    }

    restore() {
        this.energy = 100;
    }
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

// In-Game Functions
function startNewGame() {
    gameState = createGameState();

    members = ["dad", "mom", "daughter", "son"];
    // create drivers
    for (let i = 0; i < 4; i++) {
        firstName =
        lastName =
        gameState.drivers[i] = new Driver(firstName, lastName, members[i]);
    }
}



