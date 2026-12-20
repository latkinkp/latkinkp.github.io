// Импорт библиотеки с рисованием на координатской плоскости***************************************
import {drawArrow, drawDoubleArrow, drawMeterSquare} from "./libs/draw.js";


// Начальные условия ***************************************
let period = 1;
let velocity = 5;
let wavelength = 5;
let amplitude = 3;
let transverse = true;
let zObserved = 0;


// Изменение значения периода ***************************************
const periodInput = document.querySelector("#period");
periodInput.addEventListener("input", () => 
{
	switch(parseInt(periodInput.value))
	{
		case 0: period=0.05; break;
		case 1: period=0.1; break;
		case 2: period=0.2; break;
		case 3: period=0.5; break;
		case 4: period=1; break;
		case 5: period=2; break;
		case 6: period=5; break;
		default: period=1; break;
	}
	document.getElementById("wavelength").textContent = String((period*velocity).toFixed(2));
	wavelength = period*velocity;
	resetPhysics();
	console.log(period);
});


// Изменение значения скорости волны ***************************************
const velocityInput = document.querySelector("#velocity");
velocityInput.addEventListener("input", () => 
{
	switch(parseInt(velocityInput.value))
	{
		case 0: velocity=1; break;
		case 1: velocity=2; break;
		case 2: velocity=5; break;
		case 3: velocity=10; break;
		case 4: velocity=20; break;
		case 5: velocity=50; break;
		case 6: velocity=343; break;
		default: velocity=5; break;
	}
	document.getElementById("wavelength").textContent = String((period*velocity).toFixed(2));
	wavelength = period*velocity;
	resetPhysics();
});


// Изменение значения амплитуды***************************************
const amplitudeInput = document.querySelector("#amplitude");
amplitudeInput.addEventListener("input", () => 
{
	amplitude = parseInt(amplitudeInput.value);
	resetPhysics();
});


// Изменение значения замедления ***************************************
const waveTypeInput = document.querySelectorAll('input[name="waveType"]');
waveTypeInput.forEach((radio) => 
{
	radio.addEventListener("change", () => 
	{
		const selectedWaveType = document.querySelector('input[name="waveType"]:checked');
		console.log(selectedWaveType.value);
		if(selectedWaveType.value == "transverse")
		{
			transverse = true;
		}
		else
		{
			transverse = false;
		}
		resetPhysics();
	});
});


// Изменение значения замедления ***************************************
const slowInput = document.querySelectorAll('input[name="slow"]');
slowInput.forEach((radio) => 
{
	radio.addEventListener("change", () => 
	{
		const selectedSlow = document.querySelector('input[name="slow"]:checked');
		framet = DELTAT * parseFloat(selectedSlow.value);
		resetPhysics();
	});
});


// Нажатие кнопки обновления модели ***************************************
const refreshInput = document.querySelector("#refresh");
refreshInput.addEventListener("click", () => 
{
	resetPhysics();
});


// Изменение значения наблюдаемой аппликаты ***************************************
const zObservedInput = document.querySelector("#zObserved");
zObservedInput.addEventListener("input", () => 
{
	zObserved = parseInt(zObservedInput.value);
});


// Обновление страницы ***************************************
function resetPage()
{
	periodInput.value = 4; // 1
	velocityInput.value = 2; //5
	amplitudeInput.value = 3; // 3
	document.getElementById("wavelength").textContent = wavelength;
	document.querySelector('input[name="waveType"][value="transverse"]').checked = true;
	document.querySelector('input[name="slow"][value="1"]').checked = true;
	zObservedInput.value = zObserved;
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

	// Рисуем волну
	let waveValue0 = Math.cos(2*Math.PI*(time/period));
	const numberOfPoints = (width - 2 * RAD) *10 / METER;
	if(transverse)
	{
		ctx.beginPath();
		for(let i=0; i<numberOfPoints; i++)
		{
			ctx.moveTo(RAD+i*METER/10, height/2 - METER * amplitude *  waveValue0);
			waveValue0 = Math.cos(2*Math.PI*(time/period - (i+1)/(10*wavelength)));
			ctx.lineTo(RAD+(i+1)*METER/10, height/2 - METER * amplitude * waveValue0);
		}
		ctx.lineWidth = 5;
		ctx.strokeStyle = "rgb(240,120,100)";
		ctx.lineCap = "round";
		ctx.stroke();
	}
	else
	{
		let opacityAmplitude = 0.1 * amplitude;
		for(let i=0; i<numberOfPoints; i++)
		{
			ctx.beginPath();
			ctx.rect(RAD+i*METER/10, RAD, METER/10, height-2*RAD);
			ctx.globalAlpha = opacityAmplitude * (1 + waveValue0);
			ctx.fillStyle = "rgb(240, 120, 100)";
			ctx.fill();
			waveValue0 = Math.cos(2*Math.PI*(time/period - (i+1)/(10*wavelength)));
		}
	}

	// Оси
	ctx.globalAlpha = 1;
	drawMeterSquare(width - METER - RAD, METER + RAD, METER, "rgb(0, 0, 0)", ctx);
	ctx.font = "32px sans-serif";
	drawArrow(RAD, height/2, width-RAD, height/2, 5, "rgb(0,0,0)", ctx);
	ctx.fillText("z", width - 35, height/2-RAD);
	const numberOfMarks = (width - 2 * RAD) / METER -1;
	for(let i=0; i<numberOfMarks; i++)
	{
		ctx.beginPath();
		ctx.arc(RAD+i*METER, height/2, RAD/2, 0, Math.PI * 2);
		ctx.fillStyle = "rgb(0, 0, 0)";
		ctx.fill();
	}
	if(transverse)
	{
		drawArrow(RAD, height-RAD, RAD, RAD, 5, "rgb(0,0,0)", ctx);
		ctx.fillText("y", 2*RAD, 35);
		for(let i=-5; i<=5; i++)
		{
			ctx.beginPath();
			ctx.arc(RAD, height/2+i*METER, RAD/2, 0, Math.PI * 2);
			ctx.fillStyle = "rgb(0, 0, 0)";
			ctx.fill();
		}
	}

	// Наблюдаемая точка
	if(transverse)
	{
		// Сразу считаем абсциссу и ординату
		const screenXObserved = RAD + zObserved * METER;
		const screenYObserved = height / 2 - METER * amplitude * Math.cos(2 * Math.PI * (time / period - zObserved / wavelength));
		// Опорная точка
		ctx.beginPath();
		ctx.arc(screenXObserved, height/2, RAD/2, 0, Math.PI * 2);
		ctx.fillStyle = "rgb(240, 120, 100)";
		ctx.fill();
		// Соединяющая линия
		ctx.moveTo(screenXObserved, height/2);
		ctx.lineTo(screenXObserved, screenYObserved);
		ctx.lineWidth = 5;
		ctx.strokeStyle = "rgb(240,120,100)";
		ctx.stroke();
		// Наблюдаемая точка
		ctx.beginPath();
		ctx.arc(screenXObserved, screenYObserved, RAD, 0, Math.PI * 2);
		ctx.fillStyle = "rgb(240, 120, 100)";
		ctx.fill();
	}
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