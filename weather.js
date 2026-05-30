//  WEATHER APP

const weatherform = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apikey = "YOUR_OPENWEATHER_API_KEY";
weatherform.addEventListener("submit",async event=>{

    // form has default behaviour ->   refresh the page 
    event.preventDefault();// to prevent the default behaviour of form
    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getWeatherData(city);// to use await we change event to async event
            displayWeatherInfo(weatherData);

        }
        catch(error){
            console.error(error);
            displayError(error);
        }

    }
    else{
        displayError("Please enter a city")
    }
});

async function getWeatherData(city) {
    
    const apiUrl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response =  await fetch(apiUrl);
    // console.log(response);
    if(!response.ok){
        throw new Error("Could not fetch weather data");

    }

    return await response.json();
}

function displayWeatherInfo(data){

    // console.log(data);

    // here we do desructing
    const {
        name:city,
        main:{temp , humidity} , 
        weather:[{description , id}]
    }=data;
    // now we can use them as variable

    card.textContent = '';
    card.style.display = "flex";

    // now here we are going to create all the element that we want to show 
    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const  weatherEmoji = document.createElement("p");

    cityDisplay.textContent=city;
    tempDisplay.textContent = `${Math.round(temp-273)}°C`;
    humidityDisplay.textContent = `Humidity : ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");


    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);


}

function getWeatherEmoji(weatherId){

    switch(true){
        case (weatherId>=200 && weatherId<300):
            return '🌧️';
            
        case (weatherId>=300 && weatherId<400):
            return '🌧️';
           
        case (weatherId>=500 && weatherId<600) :
            return '🌧️';
        case (weatherId >= 600 && weatherId<700) :
            return '❄️';

        case(weatherId >= 700 && weatherId<800):
            return  '🌫️';
        case(weatherId=== 800) :
            return '☀️';

        case (weatherId>800 && weatherId < 810) :
            return "☁️";
        default:
            return '❓';
        }
        
              

    }


function displayError(message){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}