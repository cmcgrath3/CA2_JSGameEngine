// Source: jsGameEngine folder on Moodle

// Images object holds the Image instances for the objects in the level
const Images = {
  player: new Image(),
  enemy: new Image(),
  tile: new Image(),
  projectile: new Image(),
  collectible: new Image()
};

// AudioFiles object holds file paths of audio files
const AudioFiles = {
  // Set sources of audio files using the file paths
  jump: './resources/audio/jump.mp3', 
  collect: './resources/audio/collect.mp3',
};

// Set the image sources using their file paths
Images.player.src = './resources/images/player/player_idle_1.png';
Images.enemy.src = './resources/images/enemy/enemy.png';
Images.tile.src = './resources/images/tiles/tile.png';
Images.projectile.src = './resources/images/projectile.png';
Images.collectible.src = 'resources/images/collectibles/coin.png';

// Export the Images and AudioFiles objects
export { Images, AudioFiles };
