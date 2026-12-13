import Game from "../engine/game.js";
import Button from "./button.js";

class Menu extends Game
{
    constructor(canvasId) 
    {
        super(canvasId);
        let start = new Button(this.canvas.width/2, this.canvas.height/2, 100, 40, 'navy', "Start");
        this.addGameObject(start);
        this.camera.target = start;
    }
}

export default Menu;