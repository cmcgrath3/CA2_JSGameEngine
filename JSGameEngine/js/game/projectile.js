import GameObject from "../engine/gameobject.js";
import Physics from "../engine/physics.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import {Images} from "../engine/resources.js";

class Projectile extends GameObject {
    constructor(x, y, velocity, img, src)
    {
        super(x, y);
        this.addComponent(new Physics(velocity, {x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer("green", 20, 20, img));
        this.addComponent(new Input());
        this.source = src;
    }

    update(deltaTime)
    {
        const physics = this.getComponent(Physics);
        const input = this.getComponent(Input);

        // Filter for objects tagged as platform, player, or enemy
        let objs = this.game.gameObjects.filter(obj => obj.tag == "platform" || obj.tag == "player"|| obj.tag == "enemy");
        for(let obj of objs)
        {
            if(this.getComponent(Physics).isColliding(obj.getComponent(Physics)))
            {
                if(obj.tag == "player" && this.source.tag != "player")
                {
                    // Check if the player is blocking or if they have a power up
                    if(input.isKeyDown('KeyF'))
                    {
                        // Remove the projectile and call the player's fire() function
                        this.game.removeGameObject(this);
                        obj.fire(Images.enemyProjectile);
                    }
                    else if(obj.hasPowerUp)
                    {
                        this.game.removeGameObject(this);
                        obj.fire(Images.enemyProjectile);
                        obj.hitCounter++;
                    }
                    else
                    {
                        // Remove the projectile and call the player's hit() function if the source is the enemy and the player is not blocking
                        this.game.removeGameObject(this);
                        obj.hit();
                    }
                }
                else if(this.source.tag == "player" && obj.tag == "enemy")
                {
                    // Call the enemy's hit function if the source is the player
                    this.game.removeGameObject(this);
                    obj.hit();
                }
                else if(this.source != obj)
                {
                    this.game.removeGameObject(this);
                }
            }
        }

        super.update(deltaTime);
    }
}

export default Projectile;