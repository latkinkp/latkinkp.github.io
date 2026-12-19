// Зарисовка односторонней стрелки
function drawArrow(_x0, _y0, _x, _y, _width, _style, _ctx)
{
	if(_x - _x0 || _y - _y0)
	{
		// Рисуем линию
		_ctx.beginPath();
		_ctx.moveTo(_x0, _y0);
		_ctx.lineTo(_x, _y);
		
		// Определяем угол направления
		const dx = _x - _x0;
		const dy = _y - _y0;
		const phi = (dy > 0) ? Math.acos(dx / Math.sqrt(dx * dx + dy * dy)) : 2 * Math.PI - Math.acos(dx / Math.sqrt(dx * dx + dy * dy));

		// Рисуем скосы стрелки
		const dPhi = 18 * Math.PI / 20; // Угол должен быть тупым (пи - изначальный)
		const dLenght = _width * 2;
		_ctx.moveTo(_x, _y);
		_ctx.lineTo(_x + dLenght * Math.cos(phi + dPhi), _y + dLenght * Math.sin(phi + dPhi));
		_ctx.moveTo(_x, _y);
		_ctx.lineTo(_x + dLenght * Math.cos(phi - dPhi), _y + dLenght * Math.sin(phi - dPhi));
		_ctx.lineWidth = _width;
		_ctx.strokeStyle = _style;
		_ctx.lineCap = "round";
		_ctx.stroke();
	}
}


// Зарисовка односторонней стрелки
function drawDoubleArrow(_x0, _y0, _x, _y, _width, _style, _ctx)
{
	if(_x - _x0 || _y - _y0)
	{
		// Рисуем линию
		_ctx.beginPath();
		_ctx.moveTo(_x0, _y0);
		_ctx.lineTo(_x, _y);
		
		// Определяем угол направления
		const dx = _x - _x0;
		const dy = _y - _y0;
		const phi = (dy > 0) ? Math.acos(dx / Math.sqrt(dx * dx + dy * dy)) : 2 * Math.PI - Math.acos(dx / Math.sqrt(dx * dx + dy * dy));

		// Рисуем скосы стрелки
		const dPhi = 18 * Math.PI / 20; // Угол должен быть тупым (пи - изначальный)
		const dLenght = _width * 2;
		_ctx.moveTo(_x, _y);
		_ctx.lineTo(_x + dLenght * Math.cos(phi + dPhi), _y + dLenght * Math.sin(phi + dPhi));
		_ctx.moveTo(_x, _y);
		_ctx.lineTo(_x + dLenght * Math.cos(phi - dPhi), _y + dLenght * Math.sin(phi - dPhi));
		_ctx.moveTo(_x0, _y0);
		_ctx.lineTo(_x0 + dLenght * Math.cos(Math.PI + phi + dPhi), _y0 + dLenght * Math.sin(Math.PI + phi + dPhi));
		_ctx.moveTo(_x0, _y0);
		_ctx.lineTo(_x0 + dLenght * Math.cos(Math.PI + phi - dPhi), _y0 + dLenght * Math.sin(Math.PI + phi - dPhi));
		_ctx.lineWidth = _width;
		_ctx.strokeStyle = _style;
		_ctx.lineCap = "round";
		_ctx.stroke();
	}
}


// Зарисовка квадратной меры метра
function drawMeterSquare(_x, _y, _meter, _style, _ctx)
{
	if(_meter)
	{	
		// Рисуем квадрат
		_ctx.beginPath();
		_ctx.fillStyle = _style;
		_ctx.rect(_x, _y, _meter, - _meter);
		_ctx.fill();
		_ctx.font = 0.75*_meter + "px sans-serif";
		_ctx.fillText("1", _x - 0.75*_meter, _y - 0.25*_meter);
		_ctx.fillText("1", _x + 0.25*_meter, _y + 0.75*_meter);
	}
}


export {drawArrow, drawDoubleArrow, drawMeterSquare};