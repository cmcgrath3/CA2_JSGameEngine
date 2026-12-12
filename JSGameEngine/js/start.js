// Import the Menu class from "./game/menu.js"
import Menu from "./game/menu.js";

// Create a new instance of the Menu class with 'gameCanvas' as the canvas ID so that the game opens on the menu
const game = new Menu('gameCanvas');

// Start the game by calling the start method
game.start();

document.onvisibilitychange = async (evt) => {
    game.hide();

};