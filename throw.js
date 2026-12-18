// Начальные условия ***************************************
let velocity = 5;
let angle = 60;
let cliff = 0;
let g = 10;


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
	ballReset();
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
	ballReset();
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
	ballReset();
});
cliffInput.value = String(cliff);


// Изменение значения ускорения свободного падения ***************************************
const gravityInput = document.querySelectorAll('input[name="gravity"]');
gravityInput.forEach((radio) => 
{
	radio.addEventListener("change", () => 
	{
		const selectedGravity = document.querySelector('input[name="gravity"]:checked');
		g = parseFloat(selectedGravity.value);
		document.getElementById("maxH").textContent = "0.00";
		document.getElementById("maxL").textContent = "0.00";
		document.getElementById("maxT").textContent = "0.00";
		ballReset();
	});
});
document.querySelector('#earthApprox').checked = true;


// Изменение значения замедления ***************************************
const slowInput = document.querySelectorAll('input[name="slow"]');
slowInput.forEach((radio) => 
{
	radio.addEventListener("change", () => 
	{
		const selectedSlow = document.querySelector('input[name="slow"]:checked');
		framet = DELTAT * parseFloat(selectedSlow.value);
		document.getElementById("maxH").textContent = "0.00";
		document.getElementById("maxL").textContent = "0.00";
		document.getElementById("maxT").textContent = "0.00";
		ballReset();
	});
});
document.querySelector('#one').checked = true;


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


// Функции для канвы ***************************************
function getCanvasX(_x)
{
	return RAD + _x;
}
function getCanvasY(_y)
{
	return height - _y - RAD;
}
function drawArrow(_x0, _y0, _x, _y, _width, _style)
{
	if(_x - _x0 || _y - _y0)
	{
		// Рисуем линию
		ctx.beginPath();
		ctx.moveTo(_x0, _y0);
		ctx.lineTo(_x, _y);
		
		// Определяем угол направления
		const dx = _x - _x0;
		const dy = _y - _y0;
		const phi = (dy > 0) ? Math.acos(dx / Math.sqrt(dx * dx + dy * dy)) : 2 * Math.PI - Math.acos(dx / Math.sqrt(dx * dx + dy * dy));

		// Рисуем скосы стрелки
		const dPhi = 18 * Math.PI / 20; // Угол должен быть тупым (пи - изначальный)
		const dLenght = _width * 2;
		ctx.moveTo(_x, _y);
		ctx.lineTo(_x + dLenght * Math.cos(phi + dPhi), _y + dLenght * Math.sin(phi + dPhi));
		ctx.moveTo(_x, _y);
		ctx.lineTo(_x + dLenght * Math.cos(phi - dPhi), _y + dLenght * Math.sin(phi - dPhi));
		ctx.lineWidth = _width;
		ctx.strokeStyle = _style;
		ctx.lineCap = "round";
		ctx.stroke();
	}
}


// Создание мяча ***************************************
let ball =
{
	x: 0,
	y: cliff,
	vx: velocity * Math.cos(angle * Math.PI / 180),
	vy: velocity * Math.sin(angle * Math.PI / 180)
};
function ballReset()
{
	ball.x = 0;
	ball.y = cliff;
	ball.vx = velocity * Math.cos(angle * Math.PI / 180);
	ball.vy = velocity * Math.sin(angle * Math.PI / 180);
}


// Дальность полета и максимальная высота ***************************************
document.getElementById("maxH").textContent = "0.00";
document.getElementById("maxL").textContent = "0.00";
document.getElementById("maxT").textContent = "0.00";


// Обновление физики и рисование ***************************************
const DELTAT = 1 / 90;
function draw()
{
	time += DELTAT;
	ball.x += ball.vx * DELTAT;
	ball.vy -= g * DELTAT;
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
		ballReset();
	}

	// Обновляем поле
	ctx.clearRect(0, 0, width, height);

	// Начало координат
	ctx.beginPath();
	ctx.fillStyle = "rgb(0, 0, 0)";
	ctx.moveTo(getCanvasX(0), getCanvasY(0));
	ctx.lineTo(getCanvasX(METER), getCanvasY(0));
	ctx.moveTo(getCanvasX(0), getCanvasY(0));
	ctx.lineTo(getCanvasX(0), getCanvasY(METER));
	ctx.lineWidth = 5;
	ctx.strokeStyle = "black";
	ctx.lineCap = "round";
	ctx.stroke();

	// Оси
	ctx.font = "32px sans-serif";
	drawArrow(width - 5 - METER, getCanvasY(0), width - 5, getCanvasY(0), 5, "rgb(0, 0, 0)");
	ctx.fillText("x", width - 35, getCanvasY(RAD));
	drawArrow(getCanvasX(0), 5 + METER, getCanvasX(0), 5, 5, "rgb(0, 0, 0)");
	ctx.fillText("y", getCanvasX(RAD), 35);

	// X-проекция
	drawArrow(getCanvasX(ball.x * METER), getCanvasY(ball.y * METER), getCanvasX((ball.x + ball.vx / 4) * METER), getCanvasY(ball.y * METER), 3, "rgb(0, 0, 0)");
	// Y-проекция
	drawArrow(getCanvasX(ball.x * METER), getCanvasY(ball.y * METER), getCanvasX(ball.x * METER), getCanvasY((ball.y + ball.vy / 4) * METER), 3, "rgb(0, 0, 0)");
	// Вектор скорости
	drawArrow(getCanvasX(ball.x * METER), getCanvasY(ball.y * METER), getCanvasX((ball.x + ball.vx / 4) * METER), getCanvasY((ball.y + ball.vy / 4) * METER), 3, "rgb(240, 120, 100)");
	// Мяч
	ctx.beginPath();
	ctx.rect(getCanvasX(parseFloat(document.getElementById("maxL").textContent * METER)) - RAD / 2, height, RAD, - RAD);
	ctx.fillStyle = "rgb(240, 120, 100)";
	ctx.fill();
	ctx.beginPath();
	ctx.arc(getCanvasX(ball.x * METER), getCanvasY(ball.y * METER), RAD, 0, Math.PI * 2);
	ctx.fillStyle = "rgb(240, 120, 100)";
	ctx.fill();
}


// Реализация смены кадров и замедления
let time = 0;
let lastFrame = 0;
let framet = DELTAT;
function frame(timestamp)
{
	requestAnimationFrame(frame);
	if (timestamp - lastFrame < framet * 1000)
	{
		return;
	}
	lastFrame = timestamp;
	draw();
}
requestAnimationFrame(frame);