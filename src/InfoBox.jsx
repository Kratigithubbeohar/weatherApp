import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}){
   
    const INIT_URL='https://images.unsplash.com/photo-1647014777530-87f81c35c12d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG11bWJhaSUyMGNpdHl8ZW58MHx8MHx8fDA%3D';

    const HOT_URL = 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3VtbWVyfGVufDB8fDB8fHww';
    const COLD_URL = 'https://images.unsplash.com/photo-1519552928909-67ca7aef9265?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2ludGVyJTIwc3Vuc2V0fGVufDB8fDB8fHww';
    const RAIN_URL ='https://static.vecteezy.com/system/resources/thumbnails/053/905/043/small_2x/rain-cascades-down-lush-green-leaves-creating-a-peaceful-atmosphere-in-the-forest-during-a-quiet-afternoon-photo.jpg';

    return (
        <div className = 'InfoBox'>
            <h3>Weather Information :-</h3>
           <div className='card'>
             <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                sx={{ height: 140 }}
                image={info.humidity > 80 ? RAIN_URL
                : info.temp>15 ? 
                HOT_URL 
                : COLD_URL 
              }
                title={info.city}
            />
            
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                       {info.city} &nbsp;
                       {
                         info.humidity > 80 ? 
                         < UmbrellaIcon/>
                         :info.temp>15 ? 
                          < WbSunnyIcon/> 
                         : < AcUnitIcon/> 
                       }
                    </Typography>
                    <Typography variant="body2" color= 'text.secondary' component = {"span"} >
                   <div>Temperatur = {info.temp}&deg;C</div>
                   <div>Humidity = {info.humidity}</div>
                   <div> The Weather can be describes ad "<b>{info.weather}</b>" and Feels like = {info.feelsLike}&deg;C</div>
                  </Typography>
                </CardContent>
              </Card>
            </div> 
        </div>
    )
}
