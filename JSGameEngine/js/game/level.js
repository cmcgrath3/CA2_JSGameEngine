import Game from "../engine/game.js";
import Confiner from "../engine/confiner.js";
import Player from "./player.js";
import Platform from "./platform.js";
import Enemy from "./enemy.js";
import JumpPad from "./jumpPad.js";
import {Images} from "../engine/resources.js";

class Level extends Game 
{
    constructor(canvas)
    {
        super(canvas);

        let canvasHeight = this.canvas.height;

        this.player = new Player(100, canvasHeight-60, Images.player);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, 0, 2000, canvasHeight);

        // Add platforms
        let platforms = [
            new Platform(0, canvasHeight-80, 200, 30, 'black', Images.tile),
            new Platform(400, canvasHeight-80, 200, 30, 'black', Images.tile),
            new Platform(650, canvasHeight-200, 300, 30, 'black', Images.tile),
        ];

        for(const p of platforms)
        {
            this.addGameObject(p);
        }

        // Add enemies
        let enemies = [
            new Enemy(750, canvasHeight-200, 64, 64, 'red', Images.enemy, 100)
        ];

        for(const e of enemies)
        {
            this.addGameObject(e);
        }

        // Add jump pads
        let jumps = [
            new JumpPad(550, canvasHeight-120, 40, 40, 'green')
        ];

        for(const j of jumps)
        {
            this.addGameObject(j);
        }


        // Add player
        this.addGameObject(this.player);
    }
}

export default Level