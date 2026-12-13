import GameObject from "../engine/gameobject.js";
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js";
import Physics from "../engine/physics.js";

class MovingPlatform extends GameObject
{
    constructor(x, y, w, h, colour, img, moveLimit)
    {
        super(x, y);
        this.tag = "mPlatform";
        this.renderer = new HorizontalTileRenderer(colour, w, h, img);
        this.addComponent(this.renderer);
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}, {x:0, y:100}));
        
        this.moveLimit = moveLimit;
        this.amountMoved = 0;
    }

    update(deltaTime) 
    {
        const physics = this.getComponent(Physics);

        if(this.amountMoved < this.moveLimit)
        {
            // Add the velocity multiplied by the deltaTime to amountMoved
            this.amountMoved += Math.abs(physics.velocity.y) * deltaTime;
        }
        else 
        {
            // Swap directions if amount moved is greater than moveLimit
            physics.velocity.y *= -1;
            this.amountMoved = 0;
        }

        super.update(deltaTime);
    }
}

export default MovingPlatform