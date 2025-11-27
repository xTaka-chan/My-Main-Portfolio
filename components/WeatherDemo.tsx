import React, { useState } from 'react';
import { ArrowLeft, Cloud, Sun, CloudRain, Wind, Droplets, MapPin, Search } from 'lucide-react';

const WeatherDemo: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [city, setCity] = useState("Manila");
    const [loading, setLoading] = useState(false);
    const [weather, setWeather] = useState({
        temp: 32,
        condition: 'Sunny',
        humidity: 65,
        wind: 12
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            const conditions = ['Sunny', 'Cloudy', 'Rainy'];
            const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
            const randomTemp = Math.floor(Math.random() * (35 - 20) + 20);
            
            setWeather({
                temp: randomTemp,
                condition: randomCondition,
                humidity: Math.floor(Math.random() * 40 + 40),
                wind: Math.floor(Math.random() * 20 + 5)
            });
            setLoading(false);
        }, 1000);
    };

    const getBgGradient = () => {
        switch(weather.condition) {
            case 'Rainy': return 'from-slate-700 to-slate-900';
            case 'Cloudy': return 'from-blue-400 to-slate-500';
            default: return 'from-amber-400 to-orange-500';
        }
    };

    const getWeatherIcon = () => {
        switch(weather.condition) {
            case 'Rainy': return <CloudRain className="w-24 h-24 text-white animate-bounce" />;
            case 'Cloudy': return <Cloud className="w-24 h-24 text-white animate-pulse" />;
            default: return <Sun className="w-24 h-24 text-white animate-[spin_10s_linear_infinite]" />;
        }
    };

    return (
        <div className={`min-h-screen bg-gradient-to-br ${getBgGradient()} transition-all duration-1000 flex items-center justify-center p-4 relative overflow-hidden`}>
            {/* Ambient Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-[100px]"></div>
                <div className="absolute bottom-10 left-10 w-96 h-96 bg-white rounded-full blur-[120px]"></div>
            </div>

            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-6 sm:p-8 text-white relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <button 
                        onClick={onBack} 
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        title="Back to Portfolio"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <div className="flex items-center gap-2 text-sm font-medium bg-black/20 px-3 py-1 rounded-full">
                        <MapPin className="w-4 h-4" />
                        Live Weather
                    </div>
                </div>

                <form onSubmit={handleSearch} className="mb-8 relative">
                    <input 
                        type="text" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-white/50 focus:outline-none focus:bg-black/30 transition-all"
                        placeholder="Enter city..."
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70" />
                </form>

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-2">{loading ? 'Checking...' : city}</h2>
                    <p className="text-white/80 text-lg mb-6">{loading ? 'Please wait' : weather.condition}</p>
                    
                    <div className="flex justify-center mb-6 h-32 items-center">
                        {loading ? (
                            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            getWeatherIcon()
                        )}
                    </div>

                    <div className="text-7xl font-bold tracking-tighter">
                        {weather.temp}°
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-2">
                        <Wind className="w-6 h-6 text-white/70" />
                        <span className="text-sm text-white/70">Wind</span>
                        <span className="text-xl font-bold">{weather.wind} km/h</span>
                    </div>
                    <div className="bg-black/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-2">
                        <Droplets className="w-6 h-6 text-white/70" />
                        <span className="text-sm text-white/70">Humidity</span>
                        <span className="text-xl font-bold">{weather.humidity}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherDemo;