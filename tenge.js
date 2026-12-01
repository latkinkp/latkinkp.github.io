// Запрос курса тенге ***************************************
async function getRate()
{
   const response = await fetch("https://kurs24.kz/api/convert?from=RUB&to=KZT&amount=1" );
   if (!response.ok)
   {
      throw new Error("Ошибка запроса.");
   }
   const data = await response.json();
   return data.rate;
}
let RUBtoKZT = 0;
getRate().then(rate => {RUBtoKZT = rate;}).catch(console.error);


// Изменение значения поля рублей ***************************************
const rubleInput = document.querySelector("#ruble");
rubleInput.value = "0";
rubleInput.addEventListener("input", () => 
{
   rubleInput.value = rubleInput.value.replace(/\D/g, "");
   if(RUBtoKZT )
   {
      tengeInput.value = String(Math.round(Number(rubleInput.value) * RUBtoKZT));
   }
});


// Изменение значения поля тенге ***************************************
const tengeInput = document.querySelector("#tenge");
tengeInput.value = "0";
tengeInput.addEventListener("input", () => 
{
   tengeInput.value = tengeInput.value.replace(/\D/g, "");
   if(RUBtoKZT)
   {
      rubleInput.value = String(Math.round(Number(tengeInput.value) / RUBtoKZT));
   }
});


// Получить настоящий год (футер) ***************************************
document.getElementById('year').textContent = new Date().getFullYear();