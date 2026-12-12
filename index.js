// Ожидаемая зарплата и функция форматирования ***************************************
const salaryMin = 450000;
const salaryMax = 600000;
function roundSalary(_salary)
{
	let exp = Math.floor(Math.log10(_salary));
	return String(Math.round(_salary / Math.pow(10 , exp-1)) * Math.pow(10 , exp-1)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}


// Вывод ожидаемой зарплаты ***************************************
document.getElementById('salaryTenge').textContent = "₸ " + roundSalary(salaryMin) + " - " + roundSalary(salaryMax);
async function getRubleRate()
{
	const response = await fetch("https://kurs24.kz/api/convert?from=RUB&to=KZT&amount=100" );
	if (!response.ok)
	{
		throw new Error("Ошибка запроса.");
	}
	const data = await response.json();
	return data.result;
}
let RUBtoKZT = 0;
getRubleRate().then(result => 
{
	RUBtoKZT = result / 100;
	if ( RUBtoKZT )
	{
		document.getElementById('salaryRuble').textContent = "₽ " + roundSalary(salaryMin / RUBtoKZT) + " - " + roundSalary(salaryMax / RUBtoKZT);
	}
}).catch(console.error);
async function getDollarRate()
{
	const response = await fetch("https://kurs24.kz/api/convert?from=USD&to=KZT&amount=100" );
	if (!response.ok)
	{
		throw new Error("Ошибка запроса.");
	}
	const data = await response.json();
	return data.result;
}
let DOLtoKZT = 0;
getDollarRate().then(result => 
{
	DOLtoKZT = result / 100;
	if ( DOLtoKZT )
	{
		document.getElementById('salaryDollar').textContent = "$ " + roundSalary(salaryMin / DOLtoKZT) + " - " + roundSalary(salaryMax / DOLtoKZT);
	}
}).catch(console.error);


// Вывод строки по разности дат на английском ***************************************
function getDeltaDateEn(dateString)
{
	// Вычисление разности во времени
	const deltaTime = new Date() - new Date(dateString);
	const deltaDays = deltaTime / 86400000; // 86400000 с в дне
	const deltaYearsInt = Math.floor(deltaDays / 365.25);
	const deltaMonthsInt = Math.floor(deltaDays % 365.25 / 30.4375); // 30.4375 сут в месяце
	
	// Особый случай
	if(deltaYearsInt == 0 && deltaMonthsInt == 0)
	{
		return '0\u00A0months';
	}
					
	// Добавление строки про года
	let result = '';
	let temp = '';
	if (deltaYearsInt != 0)
	{
		temp = 'years';
		if(deltaYearsInt == 1)
		{
			temp = 'year';
		}
		result += deltaYearsInt + '\u00A0' + temp;
		if (deltaMonthsInt == 0)
		{
			return result;
		}
		result += ' and ';
	}
	
	// Добавление строки про месяцы
	temp = 'months';
	if(deltaMonthsInt == 1)
	{
		temp = 'month';
	}
	result += deltaMonthsInt + '\u00A0' + temp;
				
	return result;
}


// Вывод строки по разности дат на русском ***************************************
function getDeltaDateRu(dateString)
{
	// Вычисление разности во времени
	const deltaTime = new Date() - new Date(dateString);
	const deltaDays = deltaTime / 86400000; // 86400000 с в дне
	const deltaYearsInt = Math.floor(deltaDays / 365.25);
	const deltaMonthsInt = Math.floor(deltaDays % 365.25 / 30.4375); // 30.4375 сут в месяце
	
	// Особый случай
	if(deltaYearsInt == 0 && deltaMonthsInt == 0)
	{
		return '0\u00A0месяцев';
	}
	
	// Добавление строки про года
	let result = '';
	let temp = '';
	if (deltaYearsInt != 0)
	{
		temp = 'лет';
		if(Math.floor((deltaYearsInt % 100) / 10) != 1)
		{
			if(deltaYearsInt % 10 == 1)
			{
				temp = 'год';
			}
			if(deltaYearsInt % 10 == 2 || deltaYearsInt % 10 == 3 || deltaYearsInt % 10 == 4)
			{
				temp = 'года';
			}
		}
		result += deltaYearsInt + '\u00A0' + temp;
		if (deltaMonthsInt == 0)
		{
			return result;
		}
		result += ' ';
	}
	
	// Добавление строки про месяцы
	temp = 'месяцев';
	if(deltaMonthsInt == 1)
	{
		temp = 'месяц';
	}
	if(deltaMonthsInt == 2 || deltaMonthsInt == 3 || deltaMonthsInt == 4)
	{
		temp = 'месяца';
	}
	result += deltaMonthsInt + '\u00A0' + temp;
	
	return result;
}


// Вывод информации об опыте на английском и русском (тело) ***************************************
document.getElementById('experienceProfessionalEn').textContent = getDeltaDateEn('2013-10-16T00:00:00');
document.getElementById('experienceProfessionalRu').textContent = getDeltaDateRu('2013-10-16T00:00:00');
document.getElementById('experienceTeachingEn').textContent = getDeltaDateEn('2015-09-01T00:00:00');
document.getElementById('experienceTeachingRu').textContent = getDeltaDateRu('2015-09-01T00:00:00');
document.getElementById('experiencePstuEn').textContent = getDeltaDateEn('2025-09-01T00:00:00');
document.getElementById('experiencePstuRu').textContent = getDeltaDateRu('2025-09-01T00:00:00');