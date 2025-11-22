import { NextResponse, NextRequest } from "next/server";

const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY;

export async function GET(req: NextRequest, props: { params: Promise<{ city: string }> }) {
  try {
    // 1. FIX: Await params (Crucial for Next.js 15)
    const params = await props.params;
    const city = params.city;

    if (!city) {
      return NextResponse.json({ error: "City name is required" }, { status: 400 });
    }

    if (!OPENWEATHER_KEY) {
      console.error("Server Error: OPENWEATHER_API_KEY is missing in .env file");
      return NextResponse.json({ error: "Server misconfiguration: API Key missing" }, { status: 500 });
    }

    // 2. Fetch Current Weather (Standard Free API)
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${OPENWEATHER_KEY}`;
    const currentRes = await fetch(currentUrl);

    if (currentRes.status === 404) {
      return NextResponse.json({ error: "City not found" }, { status: 404 });
    }

    if (!currentRes.ok) {
      const errText = await currentRes.text();
      console.error("OpenWeather Current API Error:", errText);
      return NextResponse.json({ error: "Weather service error" }, { status: currentRes.status });
    }

    const currentData = await currentRes.json();

    // 3. Fetch 5-Day Forecast (Standard Free API) to simulate "Daily" and "Hourly"
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${OPENWEATHER_KEY}`;
    const forecastRes = await fetch(forecastUrl);
    const forecastData = await forecastRes.ok ? await forecastRes.json() : { list: [] };

    // 4. Process Forecast Data to look like the UI expects
    // The free API gives data every 3 hours. We will use this for "hourly".
    const hourly = forecastData.list ? forecastData.list.slice(0, 8).map((item: any) => ({
      dt: item.dt,
      temp: item.main.temp,
      weather: item.weather[0],
    })) : [];

    // We process "Daily" by picking one reading per day (e.g., around noon)
    const dailyMap = new Map();
    if (forecastData.list) {
      forecastData.list.forEach((item: any) => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        // If we haven't seen this date yet, add it (simple way to get daily list)
        if (!dailyMap.has(date)) {
            dailyMap.set(date, {
                dt: item.dt,
                temp: { max: item.main.temp_max, min: item.main.temp_min }, // Use max/min from this slot as approx
                weather: item.weather[0]
            });
        }
      });
    }
    const daily = Array.from(dailyMap.values()).slice(0, 5);

    // 5. Construct Final Response
    const result = {
      location: currentData.name, // Use the official name from API (e.g., "London" instead of "london")
      current: {
        dt: currentData.dt,
        temp: currentData.main.temp,
        feels_like: currentData.main.feels_like,
        humidity: currentData.main.humidity,
        wind_speed: currentData.wind.speed,
        weather: currentData.weather[0],
      },
      hourly: hourly,
      daily: daily,
    };

    return NextResponse.json(result);

  } catch (error) {
    console.error("Unexpected API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}