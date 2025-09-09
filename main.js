var cityInput = document.getElementById("city");
var findBtn = document.getElementById("findBtn");
var key = "412a716135d84e519f6100739252507";
var baseUrl = "https://api.weatherapi.com/v1/forecast.json?key=";
var dayInToday = document.getElementById("dayInToday");
var dateInToday = document.getElementById("dateInToday");
var city = document.getElementById("cityName")
var imageCurrent = document.getElementById("imageCurrent");
var text = document.getElementById("text");
var temp_c = document.getElementById("temp_c");
var region = document.getElementById("region");
var percentage = document.getElementById("percentage");
var wind_dir =document.getElementById("wind_dir");
var vis_km = document.getElementById("vis_km");
var secondDay = document.getElementById("secondDay");
var temp_second_day = document.getElementById("temp_second_day");
var temp_second_day_2 = document.getElementById("temp_second_day_2");
var text_2 = document.getElementById("text_2");
var image2 = document.getElementById("image2");
var thirdDay  = document.getElementById("thirdDay");
var third_temp = document.getElementById("third_temp");
var third_temp_2 = document.getElementById("third_temp_2");
var text_3 = document.getElementById("text_3");
var image3 = document.getElementById("image3");

///https://api.weatherapi.com/v1/forecast.json?key=412a716135d84e519f6100739252507&q=lo





// cityInput.addEventListener("keydown" , callApi)




cityInput.addEventListener("input" , function(){
callApi()
})



var response;
var firstDay;
var secondDay;
var thirdDay;


function callApi(){
var http = new XMLHttpRequest();
http.open("GET" , `https://api.weatherapi.com/v1/forecast.json?key=412a716135d84e519f6100739252507&q=${cityInput.value}&days=3&aqi=no&alerts=no`);
http.send();
http.addEventListener("load" , function(){
response = JSON.parse(http.response);
console.log(response)
disPlayTemprature(response);
})
}


findBtn.addEventListener("click" , callApi);
document.addEventListener("keydown" , function(event){
if(event.key =="Enter"){
callApi()
}
}
)





function disPlayTemprature(data){
const date = new Date(data.location.localtime);
const date2 = new Date(data.forecast.forecastday[1].date);
const date3 = new Date(data.forecast.forecastday[2].date);
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
dayInToday.innerText = days[date.getDay()]
dateInToday.innerText = data.location.localtime.split(" ")[0]
city.innerText = data.location.name || "";
imageCurrent.removeAttribute("src")
imageCurrent.setAttribute("src" , data.current.condition.icon);
region.innerText = data.location.region
text.innerText = data.current.condition.text;
temp_c.innerHTML = data.current.temp_c + "&deg;C";
percentage.innerText = data.current.cloud + "%";
wind_dir.innerText = data.current.wind_dir;
vis_km.innerText = data.current.vis_km + "km/h"
image2.removeAttribute("src");
image2.setAttribute("src" , data.forecast.forecastday[1].day.condition.icon);
text_2.innerText = data.forecast.forecastday[1].day.condition.text;
temp_second_day.innerHTML = data.forecast.forecastday[1].day.maxtemp_c + "&deg;C";
temp_second_day_2.innerHTML = data.forecast.forecastday[1].day.avgtemp_c + "&deg;C";
secondDay.innerText = [days[date2.getDay()]];

thirdDay.innerText = [days[date3.getDay()]];
image3.removeAttribute("src");
image3.setAttribute("src" , data.forecast.forecastday[2].day.condition.icon)
third_temp.innerHTML = data.forecast.forecastday[2].day.maxtemp_c + "&deg;C";
third_temp_2.innerHTML = data.forecast.forecastday[2].day.maxtemp_c + "&deg;C";
text_3.innerText = data.forecast.forecastday[2].day.condition.text;
localStorage.setItem("temparature" , )
}





