import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

class Checkpoint extends GameObject 
{
    constructor(x, y, w, h, colour, type)
    {
        super(x, y);
        this.addComponent(new Renderer(colour, w, h));
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}, {x:0, y:0}));
        this.tag = "checkpoint";
        this.type = type;
    }
}

export default Checkpoint