import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnySnowingIcon from '@mui/icons-material/SunnySnowing';


export default function InfoBox ({ info }){
    const INIT_URL = "https://images.unsplash.com/photo-1545134969-8debd725b007?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGR1c3R5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
   
    
    const HOT_URL = "https://media.istockphoto.com/id/1323823418/photo/low-angle-view-thermometer-on-blue-sky-with-sun-shining.jpg?s=2048x2048&w=is&k=20&c=vs-wMhpIBhtgOfVrwVCGOIqto--JCLnYkunCXaq0F7c=";
    
    const COLD_URL = "https://media.istockphoto.com/id/629628262/photo/pedestrians-and-traffic-on-a-winter-day.jpg?s=612x612&w=0&k=20&c=J3i1ERNqbTfwfGE517oVSQo9eWtB0pOtJ6SDCM0K9P0="
   
    const RAIN_URL = "https://media.istockphoto.com/id/472784066/photo/monsoon-over-kolkata.jpg?s=612x612&w=0&k=20&c=Y1pr13ov2-qNt03p7JPHV8UZaqNsJt4Vw14dJjc21TE=";
    
    return (
        <div className="InfoBox">           

            <div className="cardContainer">
             <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}

        image={info.humidity >80
           ? RAIN_URL
            : info.temp > 15
             ? HOT_URL
             : COLD_URL
            }

        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}
         {
         info.humidity >80
           ? <ThunderstormIcon/>
            : info.temp > 15
             ? <SunnySnowingIcon/>
             : <AcUnitIcon/>
            }
        </Typography>
        <Typography variant="body2"  color="text.secondary"  component={"span"}>
         <p>Temperature = {info.temp}&deg;C</p>
          <p>Humidity = {info.humidity}</p>
           <p>Min Temp = {info.tempMin}&deg;C</p>
            <p>Max Temp = {info.tempMax}&deg;C</p>
             <p>The Weather can be described as <i>{info.weather}</i> and feels like {info.feels_like}&deg;C</p>
        </Typography>
      </CardContent>     
    </Card>
    </div>
        </div>
    )

}