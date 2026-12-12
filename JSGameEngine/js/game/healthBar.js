import GameObject from "../engine/gameobject.js";

class HealthBar extends GameObject
{
    constructor(x, y, w, h, maxHealth, relative, colour = 'yellow')
    {
        super(x, y);
        this.x = x;
        this.y = y;
        this.width = w;
        this.height = h;
        this.maxHealth = maxHealth;
        this.currentHealth = maxHealth;
        this.relativeObject = relative;
        this.colour = colour;
    }

    draw(ctx)
    {
        // Draw the background of the health bar
        let camera = this.relativeObject;
        ctx.fillStyle = 'black';
        ctx.fillRect(camera.x + this.x, camera.y + this.y, this.width, this.height);

        // Draw the current health in the health bar
        let hbw = this.width * this.currentHealth / this.maxHealth;
        ctx.fillStyle = this.colour;
        ctx.fillRect(camera.x + this.x + 1, camera.y + this.y + 1, hbw, this.height-2);
    }

    setCurrentHealth(ch)
    {
        this.currentHealth = ch;
    }
}

export default HealthBar;