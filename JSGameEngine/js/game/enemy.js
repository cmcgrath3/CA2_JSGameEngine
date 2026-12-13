import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import Projectile from "./projectile.js";
import {Images} from "../engine/resources.js";

class Enemy extends GameObject {
    constructor(x, y, w, h, colour, img, moveLimit)
    {
        super(x, y);
        this.tag = "enemy";
        this.addComponent(new Renderer('red', w, h, img));
        this.addComponent(new Physics({x:50, y:0}, {x:0, y:0}));

        this.moveLimit = moveLimit;
        this.amountMoved = 0;
        this.direction = -1;

        // Radius within which the player begins to be detected
        this.radius = 150;

        this.coolDownTime=0.5;
        this.coolDownElapsed=0;

        this.health = 10;
        this.healthBar = null;
    }

    // Fire projectile
    fire(xDiff)
    {
        console.log("fire");
        this.coolDownElapsed = this.coolDownTime;
        if(xDiff < 0 && this.direction == 1)
        {
            this.game.addGameObject(new Projectile(this.x, this.y, {x:-150, y: 0}, Images.enemyProjectile, this))
        }
        else if(this.direction == -1)
        {
            this.game.addGameObject(new Projectile(this.x, this.y, {x:150, y: 0}, Images.enemyProjectile, this))
        }
    }

    hit()
    {
        this.health -= 5;
        this.healthBar.setCurrentHealth(this.health);
        if(this.health <= 0)
        {
            this.game.removeGameObject(this);
            this.game.removeGameObject(this.healthBar);
        }
    }

    update(deltaTime) 
    {
        const physics = this.getComponent(Physics);

        // Enemy idles left and right
        if(this.amountMoved < this.moveLimit)
        {
            this.amountMoved += Math.abs(physics.velocity.x) * deltaTime;
        }
        else 
        {
            physics.velocity.x *= -1;
            this.direction *= -1;
            this.amountMoved = 0;
        }

        // Check collision with platforms
        let platforms = this.game.gameObjects.filter((obj) => obj.tag == "platform");
        for(let p of platforms)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = p.y - this.getComponent(Renderer).height;
            }
        }

        // Check distance from player
        let player = this.game.gameObjects.filter((obj) => obj.tag == "player")[0];
        let xDiff = player.x - this.x;
        let yDiff = player.y - this.y;
        let distanceToPlayer = Math.sqrt(xDiff*xDiff + yDiff*yDiff);
         if(distanceToPlayer < this.radius)
        {
            //console.log(distanceToPlayer + ", " +this.coolDownElapsed);
            
            if(this.coolDownElapsed <= 0)
            {
                this.fire(xDiff);
            }
        }
        
        this.coolDownElapsed -= deltaTime;

        super.update(deltaTime);
    }
}

export default Enemy;