import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/weather', async (req, res) => {
    const cityName = req.query.city;
    
    if (!cityName) {
        return res.status(400).json({ error: 'Please provide a city name.' });
    }

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            return res.status(404).json({ error: 'City not found. Check spelling.' });
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current_weather;

        res.json({
            city: name,
            country: country || "",
            temperature: current.temperature,
            description: "Live Weather Active",
            humidity: 50,
            windSpeed: current.windspeed
        });

    } catch (err) {
        res.status(500).json({ error: 'Server connection error.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is successfully running on http://localhost:${PORT}`);
});