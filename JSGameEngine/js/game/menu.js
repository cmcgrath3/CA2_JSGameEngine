import Game from "../engine/game.js";
import Button from "./button.js";

class Menu extends Game
{
    constructor(canvasId) 
    {
        super(canvasId);
        let start = new Button(this.canvas.width/2, 100, 100, 40, 'green', "Start");
        this.addGameObject(start);
        this.camera.target = start;
    }
}

export default Menu;