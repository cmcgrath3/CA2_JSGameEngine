import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Level from "./level.js";

class Button extends GameObject 
{
    constructor(x, y, w, h, colour, text)
    {
        super(x, y);
        this.addComponent(new Renderer(w, h));
        this.width = w;
        this.height = h;
        this.colour = colour;
        this.text = text;

        // Check if button has been clicked
        this.boundClick = this.click.bind(this);
        document.addEventListener('click', this.boundClick, false);
    }

    draw(ctx)
    {
        let camera = this.game.camera;

        ctx.fillStyle = this.colour;
        ctx.fillRect(camera.x + this.x, camera.y + this.y, this.width, this.height);
        ctx.font = "20px Consolas";
        ctx.textAlign = "center";
        ctx.fillStyle = "white";

        let metrics = ctx.measureText(this.text);
        let fontHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
        ctx.fillText(this.text, camera.x + this.x + this.width/2, camera.y + this.y + fontHeight);
    }

    click(event)
    {
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.width;
        let height = this.height;
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;
        if(mouseX > this.x && mouseX < this.x + width && mouseY > this.y && mouseY < this.y + height)
        {
            if(this.text === "Start")
            {
                document.removeEventListener('click', this.boundClick, false);
                const level = new Level(this.game.canvas.id);
                level.start();
            }
        }
    }
}

export default Button