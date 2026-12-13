let player_idle = [];
for(let i = 0; i < 4; i++)
{
    let img = new Image();
    img.src = player_idle.src = './resources/images/player/idle/player_idle_'+(i+1)+'.png';
    player_idle.push(img);
}

let player_walk = [];
player_walk[0] = new Image();
player_walk[1] = new Image();
player_walk[2] = new Image();
player_walk[3] = new Image();
player_walk[0].src =  './resources/images/player/walk/player_walk_1.png';
player_walk[1].src =  './resources/images/player/walk/player_walk_2.png';
player_walk[2].src =  './resources/images/player/walk/player_walk_1.png';
player_walk[3].src =  './resources/images/player/walk/player_walk_3.png';

export {player_idle, player_walk};