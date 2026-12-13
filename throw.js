// Начальные условия ***************************************
let velocity = 10;
let angle = 60;
let cliff = 0;


// Изменение значения поля скорости броска ***************************************
const velocityInput = document.querySelector("#velocity");
velocityInput.addEventListener("input", () => 
{
	tmp = velocityInput.value;
	tmp = tmp.replace(/\D/g, "");
	tmp = tmp.replace(/^0+/, "");
	tmp = (tmp == "") ? "0" : tmp;
	tmp = (parseFloat(tmp) > 900) ? "900" : tmp;
	velocity = parseFloat(tmp);
	velocityInput.value = tmp;
	document.getElementById("maxH").textContent = "0.00";
	document.getElementById("maxL").textContent = "0.00";
	document.getElementById("maxT").textContent = "0.00";
});
velocityInput.value = String(velocity);


// Изменение значения поля угла броска ***************************************
const angleInput = document.querySelector("#angle");
angleInput.addEventListener("input", () => 
{
	tmp = angleInput.value;
	tmp = tmp.replace(/\D/g, "");
	tmp = tmp.replace(/^0+/, "");
	tmp = tmp == "" ? "0" : tmp;
	tmp = (parseFloat(tmp) > 90) ? "90" : tmp;
	angle = parseFloat(tmp);
	angleInput.value = tmp;
	document.getElementById("maxH").textContent = "0.00";
	document.getElementById("maxL").textContent = "0.00";
	document.getElementById("maxT").textContent = "0.00";
});
angleInput.value = String(angle);


// Изменение значения поля угла броска ***************************************
const cliffInput = document.querySelector("#cliff");
cliffInput.addEventListener("input", () => 
{
	tmp = cliffInput.value;
	tmp = tmp.replace(/\D/g, "");
	tmp = tmp.replace(/^0+/, "");
	tmp = tmp == "" ? "0" : tmp;
	tmp = (parseFloat(tmp) > 5) ? "5" : tmp;
	cliff = parseFloat(tmp);
	cliffInput.value = tmp;
	document.getElementById("maxH").textContent = "0.00";
	document.getElementById("maxL").textContent = "0.00";
	document.getElementById("maxT").textContent = "0.00";
});
cliffInput.value = String(cliff);


// Создание объекта canvas ***************************************
const scene = document.querySelector("#scene");
const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");


// Подготовка рабочего поля ***************************************
let width = 0; 
let height = 0;
new ResizeObserver(() => 
{
	const rect = scene.getBoundingClientRect();
	width = rect.width;
	height = rect.height;
	const dpr = window.devicePixelRatio || 1;
	canvas.width = width * dpr;
	canvas.height = height * dpr;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}).observe(scene);


// Создание мяча ***************************************
const RAD = 10;
const METER = 40;
function getCanvasX(_x)
{
	return RAD + _x;
}
function getCanvasY(_y)
{
	return height - _y - RAD;
}


// Создание мяча ***************************************
let ball =
{
	x: 0,
	y: cliff,
	vx: velocity * Math.cos(angle * Math.PI / 180),
	vy: velocity * Math.sin(angle * Math.PI / 180)
};


//Дальность полета и максимальная высота ***************************************
document.getElementById("maxH").textContent = "0.00";
document.getElementById("maxL").textContent = "0.00";
document.getElementById("maxT").textContent = "0.00";


// Смена экрана ***************************************
const DELTAT = 0.020;
const G = 9.81;
let time = 0;
let lastFrame = 0;
function frame(_time)
{
	requestAnimationFrame(frame);

	if(_time - lastFrame < DELTAT*1000) return;
	lastFrame = _time;
	time += DELTAT;
	ball.x += ball.vx * DELTAT;
	ball.vy -= G * DELTAT;
	ball.y += ball.vy * DELTAT;
	if(parseFloat(document.getElementById("maxH").textContent) < ball.y)
	{
		document.getElementById("maxH").textContent = ball.y.toFixed(2);
	}

	if(Math.round(ball.y * METER) < 0)
	{
		document.getElementById("maxL").textContent = ball.x.toFixed(2);
		document.getElementById("maxT").textContent = time.toFixed(2);
		time = 0;
		ball.x = 0;
		ball.y = cliff;
		ball.vx = velocity * Math.cos(angle * Math.PI / 180);
		ball.vy = velocity * Math.sin(angle * Math.PI / 180);
	}

	// Обновляем поле
	ctx.clearRect(0, 0, width, height);

	// Оси
	ctx.beginPath();
	// Параметры шрифта
	ctx.fillStyle = "rgb(0, 0, 0)";
	ctx.font = "32px sans-serif";
	// X
	ctx.moveTo(getCanvasX(0), getCanvasY(0));
	ctx.lineTo(getCanvasX(METER), getCanvasY(0));
	ctx.moveTo(width - 5, getCanvasY(0));
	ctx.lineTo(width - 5 - METER, getCanvasY(0));
	ctx.fillText("x", width - 35, getCanvasY(RAD));
	// Y
	ctx.moveTo(getCanvasX(0), getCanvasY(0));
	ctx.lineTo(getCanvasX(0), getCanvasY(METER));
	ctx.moveTo(getCanvasX(0), 5);
	ctx.lineTo(getCanvasX(0), 5 + METER);
	ctx.fillText("y", getCanvasX(RAD), 35);
	// Параметры линии
	ctx.lineWidth = 5;
	ctx.strokeStyle = "black";
	ctx.lineCap = "round";
	ctx.stroke();

	// Мяч
	ctx.beginPath();
	ctx.arc(getCanvasX(Math.round(ball.x * METER)), getCanvasY(Math.round(ball.y * METER)), RAD, 0, Math.PI * 2);
	ctx.fillStyle = "rgb(240, 120, 100)";
	ctx.fill();
}
requestAnimationFrame(frame);