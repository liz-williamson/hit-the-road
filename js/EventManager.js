// environment variables
var checkpoints = ["check1", "check2", "check3", "check4"];

var regions = ["Northeast", "Mid-Atlantic", "South", "Deep South", "Florida"];

// Time loss events, decreases the number of hours remaining.
var timeLossEvents = [
    "Got stuck in rush-hour traffic.",
    "Got off on the wrong exit.",
    "Missed exit.",
    "(name) unexpectedly needed to use the restroom. Stopped at a rest area.",
    "Too many people rubbernecking on the highway; stopped traffic.",
    "Slowed down due to heavy rain.",
    "Turned back to retrieve an item (name) forgot."
]

// Hazardous events. Can cause time loss and/or cost resources.
var hazardEvents = [
    "A heavy storm hits the area as you're driving.",
    "You get into a fender-bender.",
    "You get into a minor accident.",
    "You get into a major accident.",
]

// Ticket events, costs money.
var ticketEvents = [
    "You get caught running a red light.",
    "You get pulled over for speeding.",
    "You get caught making an illegal left turn.",
    "You were seen texting and driving.",
    "You get pulled over for a DUI (why were you even drinking?).",
]

