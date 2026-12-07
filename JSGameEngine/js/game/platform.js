import GameObject from "../engine/gameobject.js";
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js";
import Physics from "../engine/physics.js";

class Platform extends GameObject
{
    constructor(x, y, w, h, colour, img)
    {
        super(x, y);
        this.tag = "platform";

        this.renderer = new HorizontalTileRenderer(colour, w, h, img);
        this.addComponent(this.renderer);
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}, {x:0, y:0}));
    }
}

export default Platform