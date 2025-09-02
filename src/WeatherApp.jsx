import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import {useState} from 'react';

export default function WeatherApp(){
     const [weatherInfo,setWeatherInfo] =     useState({
            city: 'Mumbai',
            feelsLike: 31.95,
            humidity: 79,
            temp: 28,
            tempMax: 28,
            tempMin: 28,
            weather: "overcast clouds",
        });
    let updateInfo = (newInfo)=>{
          setWeatherInfo(newInfo);
    }
    
        return(
           <div style = {{textAlign:'center'}}>
              <h1>Weather App </h1>
              <SearchBox updateInfo ={updateInfo}/>
              <InfoBox info = {weatherInfo}/>
           </div>
        )
}
