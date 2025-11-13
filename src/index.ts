import axios from "axios";
import dotenv from "dotenv";
import readlineSync from "readline-sync";

dotenv.config();

interface WeatherResponse {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
  }[];
}

async function getWeather(city: string): Promise<void> {
  try {
    const apiKey = process.env.API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // ✅ clean version — TS infers AxiosResponse automatically
    const response = await axios.get<WeatherResponse>(url);

    const { name, main, weather } = response.data;

    console.log(`\nWeather Report for ${name}`);
    console.log(`Temperature: ${main.temp}°C`);
    console.log(`Humidity: ${main.humidity}%`);
    console.log(`Condition: ${weather[0]?.description ?? "No description"}`);
  } catch (error: any) {
    console.log("Unable to fetch weather data!");
    if (error.response?.status === 404) {
      console.log("City not found. Please check the name and try again.");
    } else {
      console.log("Error:", error.message);
    }
  }
}

async function startApp(): Promise<void> {
  console.log("🌦️ Welcome to TypeScript Weather App!");
  const city = readlineSync.question("Enter city name: ");
  await getWeather(city);
  console.log("\n✅ Data fetched successfully!");
}

startApp();
