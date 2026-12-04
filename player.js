// 플레이어 담당
let playerX = 300;
let playerY = 350;

// 피아노 모션: assets/piano/piano_01.png ~ piano_12.png 를 순서대로 넘겨서 애니메이션
const PIANO_FRAME_COUNT = 12;
const PIANO_SIZE = 80;        // 화면에 그릴 크기(px)
const PIANO_FRAME_DELAY = 4;  // 몇 프레임마다 다음 그림으로 넘길지

// p5의 loadImage는 index.html을 더블클릭(file://)으로 열면 브라우저 보안 때문에 실패하므로,
// 브라우저 기본 Image로 불러와서 캔버스에 직접 그린다 (Live Server / 더블클릭 둘 다 동작)
const pianoFrames = [];
for (let i = 1; i <= PIANO_FRAME_COUNT; i++) {
  const img = new Image();
  img.src = "assets/piano/piano_" + String(i).padStart(2, "0") + ".png";
  pianoFrames.push(img);
}

function updatePlayer() {
  if (keyIsDown(LEFT_ARROW)) playerX -= 4;
  if (keyIsDown(RIGHT_ARROW)) playerX += 4;
  playerX = constrain(playerX, PIANO_SIZE / 2, width - PIANO_SIZE / 2);
}

function drawPlayer() {
  const img = pianoFrames[floor(frameCount / PIANO_FRAME_DELAY) % PIANO_FRAME_COUNT];

  // 이미지가 아직 안 불러와졌으면 원래 파란 원으로 대신 그림
  if (!img.complete || img.naturalWidth === 0) {
    fill(50, 100, 255);
    circle(playerX, playerY, 40);
    return;
  }

  drawingContext.drawImage(
    img,
    playerX - PIANO_SIZE / 2,
    playerY - 10 - PIANO_SIZE / 2,
    PIANO_SIZE,
    PIANO_SIZE
  );
}
