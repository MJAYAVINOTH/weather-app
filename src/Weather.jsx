import { useState } from "react";
import axios from "axios";

function Weather(){
   
    const[city,setcity]=useState("")
    const [weather,setweather]=useState("")
    const[Temp,setTemp]=useState("")
    const[desp,setDesp]=useState("")
    
  function handlecity(evt){
     setcity(evt.target.value)
  }

function getWeather(){
    console.log("clicked")
var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0efe0b956e513b1217ad609add553e0e&units=metric`)

 weatherData.then(function(success){
        console.log(success.data)
        setweather(success.data.weather[0].main)
        setTemp(success.data.main.temp)
        setDesp(success.data.weather[0].description)
        
    }).catch(function(err){
        console.error("error fetching weather:", err)
        alert("city not found !")
        
    })

}

return(
<>
<div className="bg-black p-20">
<div className="bg-green-400 p-10 rounded-md">
  <h1 className="text-2xl font-medium">Weather report by  jayavinoth</h1>
  <p className=""> I can give you a weather report about your city </p>
   <input onChange={handlecity} type="text" className="mt-2 border border-black rounded p-2" />
    <button onClick={getWeather}  className="bg-black text-white p-2 rounded-md mt-2 m-1 "> get data</button>
  
     <div className="mt-2">
         <h1><b>Weather:</b> {weather}</h1>
         <p><b>Temperature:</b>{Temp}</p>
         <p><b>Description:</b>{desp}</p>
     </div>
</div>
</div>
</>)}

export default Weather


