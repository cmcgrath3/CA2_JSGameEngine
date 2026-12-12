import Game from "../engine/game.js";
import Confiner from "../engine/confiner.js";
import Player from "./player.js";
import Platform from "./platform.js";
import Enemy from "./enemy.js";
import JumpPad from "./jumpPad.js";
import MovingPlatform from "./movingPlatform.js";
import Collectible from "./collectible.js";
import HealthBar from "./healthBar.js";
import Button from "./button.js";
import PlayerUI from "./playerUI.js";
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
            new Platform(0, canvasHeight-30, 1000, 30, 'black', Images.tile), 
            new Platform(1200, canvasHeight-30, 2300, 30, 'black', Images.tile),

            new Platform(750, canvasHeight-400, 250, 30, 'black', Images.tile),
            new Platform(980, canvasHeight-200, 300, 30, 'black', Images.tile),
            new Platform(0, canvasHeight-450, 500, 30, 'black', Images.tile),
            new MovingPlatform(1350, canvasHeight-350, 300, 30, 'black', Images.tile, 50)
        ];

        for(const p of platforms)
        {
            this.addGameObject(p);
        }

        // Add enemies
        let enemies = [
            new Enemy(990, canvasHeight-200, 64, 64, 'red', Images.enemy, 100)
        ];

        for(const e of enemies)
        {
            this.addGameObject(e);
            e.healthBar = new HealthBar(0, -20, 60, 10, e.health, e, 'red');
            this.addGameObject(e.healthBar);
        }

        // Add jump pads
        let jumps = [
            new JumpPad(550, canvasHeight-70, 40, 40, 'green'),
        ];

        for(const j of jumps)
        {
            this.addGameObject(j);
        }

        // Add collectibles
        let collectibles = [
            new Collectible(70, canvasHeight-520, 30, 30, 'yellow')
        ];

        for(const c of collectibles)
        {
            this.addGameObject(c);
        }

        // Add player
        let playerHealthBar = new HealthBar(10, 10, 250, 20, 100, this.camera, 'yellow');
        this.addGameObject(playerHealthBar);
        this.player.setHealthBar(playerHealthBar);
        this.addGameObject(this.player);
        
        // Add UI containing score
        this.playerUI = new PlayerUI(this.canvas.width-150, 10);
        this.addGameObject(this.playerUI);
    }
}

export default Level