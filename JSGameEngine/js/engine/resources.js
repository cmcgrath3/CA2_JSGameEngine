// Source: jsGameEngine folder on Moodle

// Images object holds the Image instances for the objects in the level
const Images = {
  player: new Image(),
  enemy: new Image(),
  snowTile: new Image(),
  playerProjectile: new Image(),
  enemyProjectile: new Image(),
  collectible: new Image(),
  powerup: new Image(),
  jump: new Image()
};

// AudioFiles object holds file paths of audio files
const AudioFiles = {
  // Set sources of audio files using the file paths
  jump: './resources/audio/jump.mp3', 
  collect: './resources/audio/collect.mp3',
};

// Set the image sources using their file paths
Images.player.src = './resources/images/player/player_idle_1.png';
Images.enemy.src = './resources/images/enemy/enemy_1.png';
Images.snowTile.src = './resources/images/tiles/tile_2.png';
Images.playerProjectile.src = './resources/images/projectiles/player_projectile.png';
Images.enemyProjectile.src = './resources/images/projectiles/enemy_projectile.png';
Images.collectible.src = 'resources/images/collectibles/coin.png';
Images.powerup.src = 'resources/images/collectibles/powerup.png';
Images.jump.src = 'resources/images/cloud.png';

// Export the Images and AudioFiles objects
export { Images, AudioFiles };
