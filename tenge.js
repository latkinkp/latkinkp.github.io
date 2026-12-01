// Запрос курса тенге ***************************************
async function getRate()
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
getRate().then(result => 
{
   RUBtoKZT = result / 100;
   document.getElementById('ttor').textContent = "1₸ = " + String((1/RUBtoKZT).toFixed(2)) + "₽";
   document.getElementById('rtot').textContent = String((RUBtoKZT).toFixed(2)) + "₸ = 1₽";
}).catch(console.error);


// Изменение значения поля рублей ***************************************
const rubleInput = document.querySelector("#ruble");
rubleInput.value = "";
rubleInput.addEventListener("input", () => 
{
   rubleInput.value = rubleInput.value.replace(/\D/g, "");
   if(RUBtoKZT)
   {
      tengeInput.value = String((Number(rubleInput.value) * RUBtoKZT).toFixed(2));
   }
   rubleInput.value = rubleInput.value.replace(/^0+/, "");
});


// Изменение значения поля тенге ***************************************
const tengeInput = document.querySelector("#tenge");
tengeInput.value = "";
tengeInput.addEventListener("input", () => 
{
   tengeInput.value = tengeInput.value.replace(/\D/g, "");
   if(RUBtoKZT)
   {
      rubleInput.value = String((Number(tengeInput.value) / RUBtoKZT).toFixed(2));
   }
   tengeInput.value = tengeInput.value.replace(/^0+/, "");
});


// Получить настоящую дату ***************************************
document.getElementById('date').textContent = String(new Date().getDate()).padStart(2, '0') + "." + String(new Date().getMonth() + 1).padStart(2, '0') + "." + new Date().getFullYear();


// Получить настоящий год (футер) ***************************************
document.getElementById('year').textContent = new Date().getFullYear();
