// 플레이어 담당
let playerX = 300;
let playerY = 350;

// 피아노 모션: assets/piano/piano_01.png ~ piano_12.png 를 순서대로 넘겨서 애니메이션
const PIANO_FRAME_COUNT = 12;
const PIANO_SIZE = 80;        // 화면에 그릴 크기(px)
const PIANO_FRAME_DELAY = 4;  // 몇 프레임마다 다음 그림으로 넘길지
let pianoFrames = [];

// sketch.js(팀장 파일)를 건드리지 않도록, 처음 updatePlayer() 때 이미지를 불러온다
function loadPianoFrames() {
  for (let i = 1; i <= PIANO_FRAME_COUNT; i++) {
    const num = String(i).padStart(2, "0");
    pianoFrames.push(loadImage("assets/piano/piano_" + num + ".png"));
  }
}

function updatePlayer() {
  if (pianoFrames.length === 0) loadPianoFrames();

  if (keyIsDown(LEFT_ARROW)) playerX -= 4;
  if (keyIsDown(RIGHT_ARROW)) playerX += 4;
  playerX = constrain(playerX, PIANO_SIZE / 2, width - PIANO_SIZE / 2);
}

function drawPlayer() {
  const img = pianoFrames[floor(frameCount / PIANO_FRAME_DELAY) % PIANO_FRAME_COUNT];

  // 이미지가 아직 안 불러와졌으면 원래 파란 원으로 대신 그림
  if (!img || img.width <= 1) {
    fill(50, 100, 255);
    circle(playerX, playerY, 40);
    return;
  }

  push();
  imageMode(CENTER);
  image(img, playerX, playerY - 10, PIANO_SIZE, PIANO_SIZE);
  pop();
}
