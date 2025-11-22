"use client";
import { useEffect, useState } from "react";
import WeatherCard from "@/components/WeatherCard";

export default function WeatherPage() {
  const [city, setCity] = useState("Kathmandu");
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadWeather = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/weather/${encodeURIComponent(city)}`);
      if (!res.ok) throw new Error("City not found or API error");
      const data = await res.json();
      setWeatherData(data);
    } catch (err) {
      console.error(err);
      setError("Could not load weather. Check city name.");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadWeather(); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadWeather();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-700 to-gray-900 p-6 text-white">
      <div className="max-w-5xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h1 className="text-4xl font-bold tracking-tight">Weather Forecast</h1>
          <form onSubmit={handleSearch} className="flex w-full md:w-auto bg-white/20 backdrop-blur-md rounded-full p-1 border border-white/30 shadow-lg">
            <input 
              className="bg-transparent border-none outline-none px-4 py-2 text-white placeholder-blue-100 w-full" 
              value={city} 
              onChange={e => setCity(e.target.value)} 
              placeholder="Enter city..."
            />
            <button className="bg-white text-blue-400 px-6 py-2 rounded-full font-bold hover:bg-blue-50 transition">
              Search
            </button>
          </form>
        </div>

        {loading && <div className="text-center py-20 animate-pulse text-xl">Loading weather data...</div>}
        
        {error && <div className="bg-red-500/50 p-4 rounded-lg text-center backdrop-blur-sm">{error}</div>}

        {!loading && weatherData && weatherData.current && (
          <div className="space-y-10 animate-fade-in-up">
            
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl flex flex-col md:flex-row items-center justify-between">
              <div>
                <h2 className="text-5xl font-bold mb-2">{weatherData.location}</h2>
                <p className="text-blue-100 text-lg capitalize">{weatherData.current.weather?.description}</p>
                <div className="mt-6 flex items-center gap-8 text-sm font-medium">
                   <div className="flex items-center gap-2">
                      <span>Humidity:</span>
                      <span className="text-xl">{weatherData.current.humidity}%</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <span>Wind:</span>
                      <span className="text-xl">{weatherData.current.wind_speed} m/s</span>
                   </div>
                </div>
              </div>
              <div className="flex flex-col items-center mt-6 md:mt-0">
                <span className="text-9xl font-bold drop-shadow-lg">
                  {Math.round(weatherData.current.temp)}°
                </span>
              </div>
            </div>

            {weatherData.daily && weatherData.daily.length > 0 && (
              <div>
                <h3 className="text-2xl font-semibold mb-4 ml-1">Daily Forecast</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {weatherData.daily.slice(0, 6).map((d: any, i: number) => (
                    <WeatherCard 
                      key={i} 
                      w={{ 
                        hour: new Date(d.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }), 
                        temp: d.temp.max ?? d.temp, 
                        icon: d.weather.main 
                      }} 
                    />
                  ))}
                </div>
              </div>
            )}

            {weatherData.hourly && weatherData.hourly.length > 0 && (
              <div>
                <h3 className="text-2xl font-semibold mb-4 ml-1">Hourly Trend</h3>

                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                  {weatherData.hourly.map((h: any, i: number) => (
                    <div key={i} className="min-w-[120px]">
                      <WeatherCard 
                        w={{ 
                          hour: new Date(h.dt * 1000).getHours() + ":00", 
                          temp: h.temp, 
                          icon: h.weather.main 
                        }} 
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}