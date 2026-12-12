import Game from "../engine/game.js";
import Confiner from "../engine/confiner.js";
import Player from "./player.js";
import Platform from "./platform.js";
import Enemy from "./enemy.js";
import JumpPad from "./jumpPad.js";
import MovingPlatform from "./movingPlatform.js";
import Collectible from "./collectible.js";
import Checkpoint from "./checkpoint.js";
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
        this.camera.confiner = new Confiner(0, 0, 5000, canvasHeight);

        // Add platforms
        let platforms = [
            // Floor
            new Platform(0, canvasHeight-30, 990, 30, 'black', Images.tile), 
            new Platform(200, canvasHeight-30, 500, 30, 'black', Images.tile),
            new Platform(1600, canvasHeight-30, 400, 30, 'black', Images.tile),

            // Middle
            new Platform(450, canvasHeight-180, 300, 30, 'black', Images.tile),
            new Platform(980, canvasHeight-180, 400, 30, 'black', Images.tile),
            new Platform(3200, canvasHeight-180, 400, 30, 'black', Images.tile),

            // Top 
            new MovingPlatform(1400, canvasHeight-450, 300, 30, 'black', Images.tile, 150),
            new Platform(2800, canvasHeight-340, 300, 30, 'black', Images.tile),
        ];

        for(const p of platforms)
        {
            this.addGameObject(p);
        }

        // Add enemies
        let enemies = [
            new Enemy(1100, canvasHeight-180, 64, 64, 'red', Images.enemy, 100)
        ];

        for(const e of enemies)
        {
            this.addGameObject(e);
            e.healthBar = new HealthBar(0, -20, 60, 10, e.health, e, 'red');
            this.addGameObject(e.healthBar);
        }

        // Add jump pads
        let jumps = [
            new JumpPad(2200, canvasHeight-60, 40, 40, 'green'),
            new JumpPad(2500, canvasHeight-180, 40, 40, 'green')
        ];

        for(const j of jumps)
        {
            this.addGameObject(j);
        }

        // Add collectibles
        let collectibles = [
            new Collectible(550, canvasHeight-280, 32, 32, 'yellow', Images.collectible),
            new Collectible(1300, canvasHeight-280, 32, 32, 'yellow', Images.collectible),
            new Collectible(1500, canvasHeight-500, 32, 32, 'yellow', Images.collectible),
            new Collectible(1580, canvasHeight-500, 32, 32, 'yellow', Images.collectible),
        ];

        for(const c of collectibles)
        {
            this.addGameObject(c);
        }

        // Add checkpoints
        let checkpoints = [
            new Checkpoint(100, canvasHeight-80, 50, 50, 'lightblue')
        ];

        for(const c of checkpoints)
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