import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

class Collectible extends GameObject
{
    constructor(x, y, w, h, colour, img, type)
    {
        super(x, y);
        this.tag = "collectible";
        this.type = type;

        this.addComponent(new Renderer(colour, w, h, img));

        // Use velocity instead of gravity so the collectible does not keep going downwards
        this.addComponent(new Physics({x:0, y:30}, {x:0, y:0}, {x:0, y:0}));

        this.directionTime = 1;
        this.elapsedTime = 0;
        this.direction = -1;

        this.originalWidth = w;
        this.originalX = x;
    }  

    update(deltaTime)
    {
        const physics = this.getComponent(Physics);
        const renderer = this.getComponent(Renderer);
        this.elapsedTime += deltaTime;

        // Collectible floats up and down
        if(this.elapsedTime >= this.directionTime)
        {
            physics.velocity.y *= -1;
            this.elapsedTime = 0;
        }

        renderer.width += this.direction;
        this.x = this.originalX + ((this.originalWidth - renderer.width)/2);

        // Flip the direction when the width reaches 0 or the original width so it appears to spin
        if(renderer.width == 0 || renderer.width == this.originalWidth)
        {
            this.direction *= -1;
        }
        

        super.update(deltaTime);
    }
}

export default Collectible