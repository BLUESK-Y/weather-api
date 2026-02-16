const WeatherIcons={
    "01d":"fa-sun",
    "01n":"fa-moon",
    "02d":"fa-cloud-sun",
    "02n":"fa-cloud-moon",
    "03d":"fa-cloud",
    "03n":"fa-cloud",
    "04d":"fa-cloud",
    "04n":"fa-cloud",
    "09d":"fa-cloud-rain",
    "09n":"fa-cloud-rain",
    "10d":"fa-cloud-sun-rain",
    "10n":"fa-cloud-moon-rain",
    "11d":"fa-bolt",
    "11n":"fa-bolt",
    "13d":"fa-snowflake",
    "13n":"fa-snowflake",
    "50d":"fa-smog",
    "50n":"fa-smog"
}
const loading=document.getElementById("loading")
const error=document.getElementById("error")
const city=document.getElementById("cityName")
const searchBtn=document.getElementById("searchBtn")

const displayWeather=(data)=>{
    const temp =Math.round(data.main.temp)
    const icon=WeatherIcons[data.weather[0].icon]||'fa-sun'

    document.getElementById("temperature").textContent=`${temp}°C`
    const WeatherIcon=document.getElementById("weatherIcon")
    WeatherIcon.className=`fa-solid ${icon} weather-icon`

    const humidity =data.main.humidity
    document.getElementById("humidity").textContent=`${humidity}%`

    const windSpeed =data.wind.speed
    document.getElementById("windSpeed").textContent=`${windSpeed}km/h`
}

const getWeatherData=async(city)=>{
    try {
        loading.classList.remove("d-none")
        const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=78070de9855edb93e31f457d0e0de6f8&units=metric`)
        loading.classList.add("d-none")

       
        if(!response.ok){
            throw new Error('City not found')
        }
       

        const data=await response.json()
        displayWeather(data)
    } 
    catch (err) {
        error.textContent=err.message === "City not found" ? "City not found.Try another city":"Failed to fetch data.Refresh the page and try again"
        error.classList.remove("d-none")
    }
}
searchBtn.addEventListener("click",()=>{
   error.classList.add("d-none") 
   getWeatherData(city.value) 
})