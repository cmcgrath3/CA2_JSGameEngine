import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

// An obstacle in the game that allows the player to jump higher, but that they bounce off when running horizontally towards it
class JumpPad extends GameObject {
    constructor(x, y, w, h, colour, img)
    {
        super(x, y);
        this.tag = "jumpPad";
        this.addComponent(new Renderer(colour, w, h, img));
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}, {x:0, y:0}));
    }
}

export default JumpPad