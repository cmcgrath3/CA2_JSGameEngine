import GameObject from "../engine/gameobject.js";
import UI from "../engine/ui.js";

class PlayerUI extends GameObject
{
    constructor(x, y)
    {
        super(x, y);

        this.uiComponent = new UI("Score: 0", x, y, "24px Consolas");
        this.addComponent(this.uiComponent);
    }

    update(deltaTime)
    {
        const player = this.game.gameObjects.filter((obj) => obj.tag === "player")[0];
        let scoreText = "Score: "+player.score;
        
        this.uiComponent.setText(scoreText);
        super.update(deltaTime);
    }
}

export default PlayerUI