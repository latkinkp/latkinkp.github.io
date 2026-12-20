// Запрос курса рубля ***************************************
async function getRubleRate()
{
	const response = await fetch("https://kurs24.kz/api/convert?from=RUB&to=KZT&amount=100" );
	if (!response.ok)
	{
		throw new Error("Ошибка запроса.");
	}
	const data = await response.json();
	return data.result / 100;
}


// Запрос курса доллара ***************************************
async function getDollarRate()
{
	const response = await fetch("https://kurs24.kz/api/convert?from=USD&to=KZT&amount=100" );
	if (!response.ok)
	{
		throw new Error("Ошибка запроса.");
	}
	const data = await response.json();
	return data.result / 100;
}


export {getRubleRate, getDollarRate};