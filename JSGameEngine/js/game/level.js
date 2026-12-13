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

        this.player = new Player(100, canvasHeight-60, Images.player, canvasHeight);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, 0, 5000, canvasHeight);

        // Add platforms
        let platforms = [
            // Floor
            new Platform(0, canvasHeight-30, 990, 30, 'black', Images.snowTile), 
            new Platform(1300, canvasHeight-30, 500, 30, 'black', Images.snowTile),
            new Platform(1600, canvasHeight-30, 400, 30, 'black', Images.snowTile),

            // Middle
            new Platform(450, canvasHeight-180, 300, 30, 'black', Images.snowTile),
            new Platform(980, canvasHeight-180, 400, 30, 'black', Images.snowTile),
            new Platform(3200, canvasHeight-180, 400, 30, 'black', Images.snowTile),

            // Top 
            new MovingPlatform(1400, canvasHeight-430, 300, 30, 'black', Images.snowTile, 150),
            new Platform(2800, canvasHeight-340, 400, 30, 'black', Images.snowTile),
            new MovingPlatform(3800, canvasHeight-340, 200, 30, 'black', Images.snowTile, 150),
            new MovingPlatform(4200, canvasHeight-500, 200, 30, 'black', Images.snowTile, 150),

            new Platform(4500, canvasHeight-400, 500, 30, 'black', Images.snowTile),
        ];

        for(const p of platforms)
        {
            this.addGameObject(p);
        }

        // Add enemies
        let enemies = [
            new Enemy(350, canvasHeight-30, 64, 64, 'red', Images.enemy, 100),
            new Enemy(1100, canvasHeight-180, 64, 64, 'red', Images.enemy, 100),
            new Enemy(1600, canvasHeight-180, 64, 64, 'red', Images.enemy, 100),
            new Enemy(3400, canvasHeight-180, 64, 64, 'red', Images.enemy, 100)
        ];

        for(const e of enemies)
        {
            this.addGameObject(e);
            e.healthBar = new HealthBar(0, -20, 60, 10, e.health, e, 'red');
            this.addGameObject(e.healthBar);
        }

        // Add jump pads
        let jumps = [
            new JumpPad(2200, canvasHeight-60, 60, 35, 'white', Images.jump),
            new JumpPad(2500, canvasHeight-180, 60, 35, 'white', Images.jump)
        ];

        for(const j of jumps)
        {
            this.addGameObject(j);
        }

        // Add collectibles
        let collectibles = [
            new Collectible(550, canvasHeight-270, 32, 32, 'yellow', Images.collectible, "coin"),
            new Collectible(1300, canvasHeight-270, 32, 32, 'yellow', Images.collectible, "coin"),
            new Collectible(1500, canvasHeight-490, 32, 32, 'yellow', Images.collectible, "coin"),
            new Collectible(1580, canvasHeight-490, 32, 32, 'yellow', Images.collectible, "coin"),
            new Collectible(2900, canvasHeight-470, 32, 32, 'yellow', Images.collectible, "coin"),
            new Collectible(3100, canvasHeight-470, 32, 32, 'yellow', Images.collectible, "coin"),
            new Collectible(3300, canvasHeight-270, 32, 32, 'yellow', Images.powerup, "powerup"),
            new Collectible(2300, canvasHeight-400, 32, 32, 'yellow', Images.collectible, "coin"),
        ];

        for(const c of collectibles)
        {
            this.addGameObject(c);
        }

        // Add checkpoints
        let checkpoints = [
            new Checkpoint(100, canvasHeight-80, 50, 50, 'skyblue', "checkpoint"),
            new Checkpoint(4800, canvasHeight-450, 50, 50, 'skyblue', "end")
        ];

        for(const c of checkpoints)
        {
            this.addGameObject(c);
        }

        // Add player
        let playerHealthBar = new HealthBar(10, 10, 250, 20, 100, this.camera, 'green');
        this.addGameObject(playerHealthBar);
        this.player.setHealthBar(playerHealthBar);
        this.addGameObject(this.player);
        
        // Add UI containing score
        this.playerUI = new PlayerUI(this.canvas.width-150, 10);
        this.addGameObject(this.playerUI);
    }
}

export default Level