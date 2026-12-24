// Импорт библиотеки с выбором цвета***************************************
import {getColorByWaveLength} from "./libs/color.js";


// Начальные условия ***************************************
let wavelength = 500;
let lengthA = 100;
let lengthB = 100;
let obstacleType = 1;
let samples = 100;
let isCalculating = false;


// Изменение значения длины волны ***************************************
const wavelengthInput = document.querySelector("#wavelength");
wavelengthInput.addEventListener("input", () => 
{
	wavelength = parseInt(wavelengthInput.value);
	document.getElementById("wavelengthOutput").textContent = wavelength;
	resetPhysics();
});


// Изменение значения длины А ***************************************
const lengthAInput = document.querySelector("#lengthA");
lengthAInput.addEventListener("input", () => 
{
	lengthA = parseInt(lengthA.value);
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


// Нажатие кнопки обновления модели ***************************************
const refreshInput = document.querySelector("#start");
refreshInput.addEventListener("click", () => 
{
	resetPhysics();
});


// Обновление страницы ***************************************
function resetPage()
{
	wavelengthInput.value = wavelength;
	lengthAInput.value = lengthA;
	lengthBInput.value = lengthB;
	document.getElementById("wavelengthOutput").textContent = wavelength;
	document.getElementById("lengthAOutput").textContent = lengthA;
	document.getElementById("lengthBOutput").textContent = lengthB;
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
let RAD = 10;
const METER = 30;
function resetPhysics()
{
	time = 0;
}



// Обновление физики и рисование ***************************************
const DELTAT = 1 / 60;
function draw()
{
	// Обновляем время
	time += DELTAT;

	// Обновляем поле
	ctx.clearRect(0, 0, width, height);
	ctx.beginPath();
	ctx.rect(0, 0, width, height);
	ctx.fillStyle = getColorByWaveLength(wavelength);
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