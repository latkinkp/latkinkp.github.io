// Изменение значения поля скорости броска ***************************************
const velocityInput = document.querySelector("#velocity");
velocityInput.value = "";
velocityInput.addEventListener("input", () => 
{
	velocityInput.value = velocityInput.value.replace(/\D/g, "");
	velocityInput.value = velocityInput.value.replace(/^0+/, "");

});


// Изменение значения поля угла броска ***************************************
const angleInput = document.querySelector("#angle");
angleInput.value = "";
angleInput.addEventListener("input", () => 
{
	angleInput.value = angleInput.value.replace(/\D/g, "");
	angleInput.value = angleInput.value.replace(/^0+/, "");

});


const box = document.querySelector("#scene");
const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");


let width, height;
const ball = { x: 0, y: 40, radius: 15, vy: 10 };


new ResizeObserver(() => {
  const rect = box.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  width = rect.width;
  height = rect.height;

  // Физический размер холста для чёткого отображения
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Мячик по горизонтали в центре блока
  ball.x = width / 2;
}).observe(box);


// Смена экрана ***************************************
const interval = 1000 / 120;
let lastFrame = 0;
function frame(time)
{
  requestAnimationFrame(frame);

  if (time - lastFrame < interval) return;
  lastFrame = time;
  
  ball.vy += 9.8;
  ball.y += ball.vy;

  const floor = height - ball.radius;
  if(ball.y > floor) 
  {
    ball.y = floor;
    ball.vy *= -0.5;
  }

  ctx.clearRect(0, 0, width, height);
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgb(240, 120, 100)";
  ctx.fill();
}
requestAnimationFrame(frame);