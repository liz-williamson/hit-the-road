var gameState = {
    carType: null,
    numDrivers: 4,
    milesLeft: 1000,
    totalDays: 0,
    daysLeft: 50,
    morale: 100,
    money: 200,
    drivers: [],
    currentDriver: null,
    carUpgrades: [],
}

var resources = {
    gas: 0,
    food: 0,
    medicine: 0,
    tires: 0,
    lights: 0,
    windshields: 0,
    games: 0,
}

const driver = {
    firstName: null,
    lastName: null,
    energy: 100,
    member: null,
    isLowEnergy: this.energy < 50 ? true : false,
    isSick: this.energy < 25 ? true : false,
    get restore() {
        this.energy = 100;
    },
}



