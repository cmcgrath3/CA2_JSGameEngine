import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Animator from "../engine/Animator.js";
import Animation from "../engine/Animation.js";
import Physics from "../engine/physics.js";
import Input from "../engine/input.js";
import Projectile from "./projectile.js";
import ParticleSystem from "../engine/particleSystem.js";
import Collectible from "./collectible.js";
import {Images} from "../engine/resources.js";
import {player_idle, player_walk} from "./animations.js";

class Player extends GameObject 
{
    constructor(x, y, img, gl)
    {
        super(x, y);
        this.tag = "player";

        // this.renderer = new Renderer('blue', 67, 62, img,);
        // this.addComponent(this.renderer);

        // Animations
        this.animator = new Animator('blue', 67, 62);
        this.addComponent(this.animator);

        let idle = new Animation('blue', 67, 63, player_idle, 5);
        let walk = new Animation('blue', 67, 63, player_walk, 4);
        this.animator.addAnimation("idle", idle);
        this.animator.addAnimation("walk", walk);
        this.animator.setAnimation("idle");
        this.renderer = this.animator;

        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Input());

        this.direction = 1;
        this.speed = 200;
        this.isOnPlatform = false;
        this.isJumping = false;

        // Default jump force
        this.jumpForce = 300;

        // Check if player is on the jump pad
        this.onJumpPad = false;

        this.jumpTime = 1;
        this.jumpTimer = 0;

        // Attack cooldown
        this.coolDownTimer = 0.5;
        this.coolDownValue = 0.5;

        this.score = 0;
        this.collected = 0;

        this.health = 100;
        this.healthBar = null;
        this.lastPos = {x:this.x, y:this.y};

        this.lastCheckpoint;

        this.hasPowerUp = false;
        this.hitCounter = 0;

        this.groundLevel = gl;
        this.gameOver = false;
    }

    // Takes an argument for the force of the jump to allow varying heights
    startJump(force)
    {
        if(this.isOnPlatform)
        {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -force;
            this.isOnPlatform = false;
        }
        else if(this.onJumpPad)
        {
            this.getComponent(Physics).velocity.y = -force;
            this.onJumpPad = false;
        }
    }

    updateJump(deltaTime)
    {
        const physics = this.getComponent(Physics);
        const input = this.getComponent(Input);
        this.jumpTimer -= deltaTime;
        if(this.jumpTimer <= 0 || physics.velocity.y > 0)
        {
            this.isJumping = false;
        }
    }

    fire(projectile)
    {
        if(this.coolDownTimer > this.coolDownValue)
        {
            this.coolDownTimer = 0;
            let renderer = this.getComponent(Renderer);

            // Add a new projectile
            this.game.addGameObject(new Projectile(this.x + renderer.width/2, this.y + renderer.height/2, {x:150*this.direction, y:0}, projectile, this));
        }
    }

    setHealthBar(hb)
    {
        this.healthBar = hb;
    }

    updateHealthBar(newValue)
    {
        this.healthBar.setCurrentHealth(newValue);

        // New Feature: Change colour of health bar when health drops below half of maximum health
        if(this.healthBar.currentHealth <= this.healthBar.maxHealth/2)
        {
            this.healthBar.colour = "yellow";
        }
        else
        {
            this.healthBar.colour = "green";
        }
    }

    hit() 
    {
        this.health -= 10;
        this.updateHealthBar(this.health);
        if(this.health <= 0)
        {
            this.die();
        }
    }

    die()
    {
        // Last position of player on death
        this.lastPos.x = this.x;
        this.lastPos.y = this.y;

        // Reset player to last checkpoint
        this.x = this.lastCheckpoint.x;
        this.y = this.lastCheckpoint.y;

        this.score = 0;
        this.health = 100;
        this.updateHealthBar(this.health);

        // New Feature: Drop collected items at point of death
        for(let i = 0; i < this.collected; i++)
        {
            this.game.addGameObject(new Collectible(this.lastPos.x+(i*10), this.lastPos.y, 32, 32, 'yellow', Images.collectible, "coin"));
        }

        this.collected = 0;
    }

    emitParticles(collectible)
    {
        const particleSystem = new ParticleSystem(collectible.x, collectible.y, 'yellow', 20, 1, 0.5);
        this.game.addGameObject(particleSystem);
    }

    update(deltaTime)
    {
        const physics = this.getComponent(Physics);
        const input = this.getComponent(Input);

        // Movement
        if(input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA') )
        {
            physics.velocity.x = -this.speed;
            this.direction = -1;
            this.animator.setAnimation("walk");
        }
        else if(input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD') )
        {
            physics.velocity.x = this.speed;
            this.direction = 1;
            this.animator.setAnimation("walk");
        }
        else
        {
            physics.velocity.x = 0;
            this.animator.setAnimation("idle");
        }

        // Jump
        if(input.isKeyDown('Space') && this.isOnPlatform)
        {
            this.startJump(this.jumpForce);
        }
        if(this.isJumping)
        {
            this.updateJump(deltaTime);
        }

        // Fire Projectile
        if(input.isKeyDown('Enter'))
        {
            this.fire(Images.playerProjectile);
        }
        
        // Detect collision with Platform
        let platforms = this.game.gameObjects.filter((obj) => obj.tag === "platform");
        for(const p of platforms)
        {
            if(!this.isJumping)
            {
                if(physics.isColliding(p.getComponent(Physics)))
                {
                    physics.velocity.y = 0;
                    physics.acceleration.y = 0;
                    
                    this.y = p.y - this.renderer.height;

                    this.isOnPlatform = true;
                }
            }
        }

        // New Feature: Detect collision with Moving Platform 
        let mPlatforms = this.game.gameObjects.filter((obj) => obj.tag === "mPlatform");
        for(const p of mPlatforms)
        {
            if(!this.isJumping)
            {
                if(physics.isColliding(p.getComponent(Physics)))
                {
                    // Set the player's velocity to match the velocity of the moving platform
                    physics.velocity.y = p.getComponent(Physics).velocity.y;
                    
                    // Set the player's y position to overlap with the y position of the platform
                    this.y = p.y - this.renderer.height+1;

                    this.isOnPlatform = true;
                }
            }
        }

        // New Feature: Detect collision with Jump Pad
        let jumps = this.game.gameObjects.filter((obj) => obj.tag === "jumpPad");
        for(const j of jumps) 
        {
            if(physics.isColliding(j.getComponent(Physics)))
            {
                this.y = j.y - this.renderer.height;
                this.onJumpPad = true;

                // Player jumps automatically whenever they collide with the jump pad
                while(this.onJumpPad == true)
                {
                    // startJump() takes a higher force value as an argument to increase the height of the jump
                    this.startJump(500);
                }
            }
        }

        // Detect collision with Enemy
        let enemies = this.game.gameObjects.filter((obj) => obj.tag === "enemy");
        for(const e of enemies)
        {
            if(physics.isColliding(e.getComponent(Physics)))
            {
                if(this.hasPowerUp)
                {
                    // Increase number of times hit
                    this.hitCounter++;
                }
                else if(!this.hasPowerUp)
                {
                    this.die();
                }
            }
        }

        // Collectibles
        let collectibles = this.game.gameObjects.filter((obj) => obj.tag === "collectible");
        for(const c of collectibles)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                if(c.type === "coin")
                {
                    this.score += 10;
                    this.collected++;
                    this.emitParticles(c);
                    this.game.removeGameObject(c);
                }
                else if(c.type === "powerup")
                {
                    this.hasPowerUp = true;
                    this.emitParticles(c);
                    this.game.removeGameObject(c);
                }
            }
        }

        // Checkpoints
        let checkpoints = this.game.gameObjects.filter((obj) => obj.tag === "checkpoint");
        for(const c of checkpoints)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                if(c.type === "checkpoint")
                {
                    this.lastCheckpoint = {x:c.x, y:c.y-this.getComponent(Renderer).height};
                }
                else if(c.type === "end")
                {
                    this.gameOver = true;
                }
            }
        }
        
        this.coolDownTimer += deltaTime;

        super.update(deltaTime);

        if(this.hitCounter >= 3)
        {
            this.hasPowerUp = false;
        }

        if(this.y > this.groundLevel)
        {
            this.die();
        }
    }
}

export default Player