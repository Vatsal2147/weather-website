const api = "5bc86ed8c4b12acce98a3e0a64b7c0b3";
const apiURL= "https://api.openweathermap.org/data/2.5/weather?units=metric&q="
const input = document.querySelector("input");
const searchBtn = document.querySelector("button");

async function checkWeather(city){
    const promise = await fetch(apiURL + city + `&appid=${api}`);
    if(promise.status==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";   
    }
    const data = await promise.json();
    
    document.querySelector(".city").innerText = data.name;
    document.querySelector(".temp").innerText = data.main.temp + "°C" ;
    document.querySelector(".humidity").innerText = data.main.humidity + "%";
    document.querySelector(".wind").innerText = data.wind.speed + "km/h";
    let img = document.querySelector(".weather-icon");
    
    
    if(data.weather[0].main=='Clouds'){
        img.setAttribute("src", "./images/weather-app-img/images/clouds.png" );
    }
    else if(data.weather[0].main=='Clear'){
        img.setAttribute("src", "./images/weather-app-img/images/clear.png" );
    }
    else if(data.weather[0].main=='Rain'){
        img.setAttribute("src", "./images/weather-app-img/images/rain.png" );
    }
    else if(data.weather[0].main=='Mist'){
        img.setAttribute("src", "./images/weather-app-img/images/mist.png" );
    }
    else if(data.weather[0].main=='Snow'){
        img.setAttribute("src", "./images/weather-app-img/images/snow.png" );
    }
    else if(data.weather[0].main=='Drizzle'){
        img.setAttribute("src", "./images/weather-app-img/images/drizzle.png" );
    }

    document.querySelector(".weather").style.display = "block"
   

}

searchBtn.addEventListener("click", ()=>{
    checkWeather(input.value);
});




