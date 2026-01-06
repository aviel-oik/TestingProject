import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/check-weather', (req, res) => {
    console.log('enter to /check-weather endpoint');
    const { temperature, windSpeed } = req.body;
    if (!temperature || !windSpeed)
        return res.status(400).json({ error: 'Missing temperature or windSpeed' });
    if (typeof temperature !== 'number' || typeof windSpeed !== 'number')
        return res.status(400).json({ error: 'Invalid input data' });
    const result = isSafeToHike(temperature, windSpeed);
    res.json(result);
});

function isSafeToHike(temperature, windSpeed) {
    console.log('enter to isSafeToHike function');
    if (temperature < 0 || temperature > 35 || windSpeed > 50) {
        return { safe: false, message: 'Too windy to hike!' };
    }
    return { safe: true, message: 'All conditions are good for hiking!' };
}

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});