// Импорт библиотеки с курсами ***************************************
import {getRubleRate} from "./libs/rate.js";

// Запрос курса тенге ***************************************
let RUBtoKZT = 0;
getRubleRate().then(result => 
{
	RUBtoKZT = result;
	document.getElementById("ttor").textContent = "1₸ = " + String((1/RUBtoKZT).toFixed(2)) + "₽";
	document.getElementById("rtot").textContent = String((RUBtoKZT).toFixed(2)) + "₸ = 1₽";
}).catch(console.error);


// Изменение значения поля рублей ***************************************
const rubleInput = document.querySelector("#ruble");
rubleInput.value = "";
rubleInput.addEventListener("input", () => 
{
 	rubleInput.value = rubleInput.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
	if (RUBtoKZT)
	{
    		tengeInput.value = (Number(rubleInput.value) * RUBtoKZT).toFixed(2);
	}
});


// Изменение значения поля тенге ***************************************
const tengeInput = document.querySelector("#tenge");
tengeInput.value = "";
tengeInput.addEventListener("input", () => {
 	tengeInput.value = tengeInput.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
	if (RUBtoKZT)
	{
    		rubleInput.value = (Number(tengeInput.value) / RUBtoKZT).toFixed(2);
	}
});


// Получить настоящую дату ***************************************
document.getElementById("date").textContent = String(new Date().getDate()).padStart(2, "0") + "." + String(new Date().getMonth() + 1).padStart(2, "0") + "." + new Date().getFullYear();