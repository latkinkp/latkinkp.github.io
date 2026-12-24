import {getColorByWaveLength} from "./libs/color.js";
import {drawArrow, drawDoubleArrow, drawMeterSquare} from "./libs/draw.js";
import {RAD, CENTIMETER, GAP} from "./libs/sizes.js";


// Начальные условия ***************************************
let wavelength = 550;
let lengthA = 100;
let lengthB = 100;
let obstacleType = 1;
let size = 1000;
let samples = 100;
let isCalculating = false;
let color = getColorByWaveLength(wavelength);


// Изменение значения длины волны ***************************************
const wavelengthInput = document.querySelector("#wavelength");
wavelengthInput.addEventListener("input", () => 
{
	wavelength = parseInt(wavelengthInput.value);
	color = getColorByWaveLength(wavelength);
	document.getElementById("wavelengthOutput").textContent = wavelength;
	resetPhysics();
});


// Изменение значения длины А ***************************************
const lengthAInput = document.querySelector("#lengthA");
lengthAInput.addEventListener("input", () => 
{
	lengthA = parseInt(lengthAInput.value);
	document.getElementById("lengthAOutput").textContent = lengthA;
	resetPhysics();
});


// Изменение значения длины B ***************************************
const lengthBInput = document.querySelector("#lengthB");
lengthBInput.addEventListener("input", () => 
{
	lengthB = parseInt(lengthBInput.value);
	document.getElementById("lengthBOutput").textContent = lengthB;
	resetPhysics();
});


// Изменение значения размера препятствия ***************************************
const sizeInput = document.querySelector("#size");
sizeInput.addEventListener("input", () => 
{
	size = parseInt(sizeInput.value);
	document.getElementById("sizeOutput").textContent = size;
	resetPhysics();
});


// Нажатие кнопки старта и остановки модели ***************************************
const refreshInput = document.querySelector("#start");
refreshInput.addEventListener("click", () => 
{
	if(isCalculating)
	{
		isCalculating = false;
	}
	else
	{
		isCalculating = true;
		draw();
	}
});


// Изменение значения величины дискретизации ***************************************
const samplesInput = document.querySelector("#samples");
samplesInput.addEventListener("input", () => 
{
	samples = parseInt(samplesInput.value);
	resetPhysics();
});


// Обновление страницы ***************************************
function resetPage()
{
	wavelengthInput.value = wavelength;
	color = getColorByWaveLength(wavelength);
	lengthAInput.value = lengthA;
	lengthBInput.value = lengthB;
	sizeInput.value = size;
	samplesInput.value = samples;
	document.getElementById("wavelengthOutput").textContent = wavelength;
	document.getElementById("lengthAOutput").textContent = lengthA;
	document.getElementById("lengthBOutput").textContent = lengthB;
	document.getElementById("sizeOutput").textContent = size;
}
resetPage();


// Подготовка рабочего поля ***************************************
const scene = document.querySelector("#scene");
const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");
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


// Обновление физики ***************************************
function resetPhysics()
{
	// Вердикт про дифракцию
	console.log("d=" + size + " B=" + lengthB + " lambda=" + wavelength);
	let difractionQuantity = (size * size * 1e-18) / (lengthB * 1e-3 * wavelength * 1e-9);
	if(difractionQuantity <= 0.1)
	{
		document.getElementById("discuss").textContent = "<<1 — дифракция Френеля (";
	}
	else if(difractionQuantity >= 10)
	{
		document.getElementById("discuss").textContent = ">>1 — дифракция Фраунгофера (";
	}
	else
	{
		document.getElementById("discuss").textContent = "~1 — промежуточная дифракция (";
	}
	if(lengthB)
	{
		document.getElementById("discuss").textContent += difractionQuantity.toFixed(3);
	}
	else
	{
		document.getElementById("discuss").textContent += "∞";
	}
	document.getElementById("discuss").textContent +=  ")";
	
	
	// Обновляем поле
	ctx.clearRect(0, 0, width, height);
	// Препятствие
	for(let i = 1; i <= 5; i++)
	{
		ctx.beginPath();
		ctx.rect(0.2 * width, (i + 1) * 0.5 * RAD + GAP, 0.6 * width, 0.5 * RAD);
		if(i % 2)
		{
			ctx.fillStyle = "rgb(0, 0, 0)";
		}
		else
		{
			ctx.fillStyle = "rgb(100, 100, 100)";
		}
		ctx.fill();
	}
	//Экран
	ctx.beginPath();
	ctx.rect(0.2 * width, 3.5 * RAD + 2 * GAP, 0.6 * width, 3.5 * RAD);
	ctx.fillStyle = "rgb(0, 0, 0)";
	ctx.fill();
	ctx.beginPath();
	ctx.rect(0.2 * width + 0.25 * RAD, 3.75 * RAD + 2 * GAP, 0.6 * width - 0.5 * RAD, 3 * RAD);
	ctx.fillStyle = "rgb(255, 255, 255)";
	ctx.fill();
	// Первый ворох стрелок
	for(let i =- 4; i <= 4; i++)
	{
		drawArrow(0.5 * width, RAD, 0.5 * width + i * RAD, RAD + GAP, 3, color, ctx);
	}
	drawDoubleArrow(0.5 * width + 12 * RAD, RAD, 0.5 * width + 12 * RAD, RAD + GAP, 5, "rgb(0, 0, 0)", ctx);
	// Второй ворох стрелок
	for(let i =- 4; i <= 4; i++)
	{
		drawArrow(0.5 * width + i * RAD, 3.5 * RAD + GAP, 0.5 * width + i * 2.5 * RAD, 3.5 * RAD + 2 * GAP, 3, color, ctx);
	}
	drawDoubleArrow(0.5 * width + 12 * RAD, 3.5 * RAD + GAP, 0.5 * width + 12 * RAD, 3.5 * RAD + 2 * GAP, 5, "rgb(0, 0, 0)", ctx);
	// ПОДПИСИ К РАЗМЕРАМ!!!!!!!!!!!!!!!!!!!!!!

}


// Обновление физики и рисование ***************************************
function draw()
{
	// Обновляем поле
	resetPhysics();
}


// Реализация смены кадров
function frame(timestamp)
{
	requestAnimationFrame(frame);
	draw();
}
requestAnimationFrame(frame);