// Зарисовка односторонней стрелки
function getColorByWaveLength(_lambda)
{	
	// Рабочая переменная
	let tmp = _lambda;
	tmp = (tmp <= 380) ? 380 : tmp; // Обрезаем УФ
	tmp = (tmp >= 740) ? 740 : tmp; // Обрезаем ИК
	tmp = 1000000000 / tmp; // Квантовое число

	// Расчёт синего (437 нм - 2288330)
	let blue = Math.exp( - Math.pow((tmp - 2288330) /  20e4, 2));
	// Расчёт зелёного (533 нм - 1876173)
	let green = Math.exp( - Math.pow((tmp - 1876173) /  20e4, 2));
	// Расчёт красного (564 нм - 1773050)
	let red = Math.exp( - Math.pow((tmp - 1773050) /  20e4, 2));
	red += 0.025 * Math.exp( - Math.pow((tmp - 2631579) /  20e4, 2))

	// Нормирование
	const max = Math.max(red, green, blue);
	red *= 255 / max;
	green *= 255 / max;
	blue *= 255 / max;

	// Вывод RGB
	return "rgb(" + Math.round(red) +"," + Math.round(green) + ","  + Math.round(blue) + ")";
}

export {getColorByWaveLength};