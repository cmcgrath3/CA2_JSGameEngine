import GameObject from "../engine/gameobject.js";
import UI from "../engine/ui.js";

class PlayerUI extends GameObject
{
    constructor(x, y)
    {
        super(x, y);

        this.scoreUI = new UI("Score: 0", x, y, "24px Consolas", "navy");
        this.gameOverUI = new UI("", x-500, y, "24px Consolas", "navy");
        this.addComponent(this.scoreUI);
        this.addComponent(this.gameOverUI);
    }

    update(deltaTime)
    {
        const player = this.game.gameObjects.filter((obj) => obj.tag === "player")[0];
        let scoreText = "Score: "+player.score;
        let gameOverText = "Level 1 Complete";
        this.scoreUI.setText(scoreText);

        if(player.gameOver)
        {
            this.gameOverUI.setText(gameOverText);
        }
        
        super.update(deltaTime);
    }
}

export default PlayerUI