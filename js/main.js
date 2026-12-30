import { createInterface } from "node:readline/promises";
import { gameState, startNewGame, nextTurn, endGame } from "./GameState.js";

console.log("main is running");

const rl = createInterface({ input: process.stdin, output: process.stdout });

function getInput(question) {
    return rl.question(question + " ");
}

await startNewGame(getInput);
// while (!gameState.isOver) {
//    nextTurn();
// }
endGame();

rl.close();