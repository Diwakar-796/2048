const r = require("raylib");

function createWindow(window) {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.fps);
}

function setup() {
  const window = {
    width: 500,
    height: 500,
    title: "2048",
    fps: 60,
  };

  createWindow(window);

  return { window };
}

function update(world) {}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  r.DrawRectangle(100, 100, 100, 100, r.RED);

  r.EndDrawing();
}

function running() {
  return !r.WindowShouldClose();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
