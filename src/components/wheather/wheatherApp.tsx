"use client";

import {
  AlertCircle,
  Cloud,
  CloudRain,
  Droplets,
  Eye,
  Loader2,
  MapPin,
  Moon,
  Search,
  Snowflake,
  Sun,
  Wind,
} from "lucide-react";
import { useEffect, useState } from "react";

const mockWeatherData = {
  current: {
    location: "New York, NY",
    temperature: 22,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    visibility: 10,
    icon: "partly-cloudy",
  },
  forecast: [
    {
      date: "Today",
      condition: "Partly Cloudy",
      high: 24,
      low: 18,
      icon: "partly-cloudy",
    },
    { date: "Tomorrow", condition: "Sunny", high: 28, low: 20, icon: "sunny" },
    { date: "Wed", condition: "Rainy", high: 19, low: 15, icon: "rainy" },
    { date: "Thu", condition: "Cloudy", high: 21, low: 16, icon: "cloudy" },
    { date: "Fri", condition: "Sunny", high: 26, low: 19, icon: "sunny" },
  ],
  hourly: [
    { time: "12 PM", temp: 22, condition: "partly-cloudy" },
    { time: "1 PM", temp: 23, condition: "partly-cloudy" },
    { time: "2 PM", temp: 24, condition: "sunny" },
    { time: "3 PM", temp: 25, condition: "sunny" },
    { time: "4 PM", temp: 24, condition: "partly-cloudy" },
    { time: "5 PM", temp: 23, condition: "partly-cloudy" },
  ],
};

const WheatherApp = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("daily");

  useEffect(() => {
    // Load initial weather data
    setLoading(true);
    setTimeout(() => {
      setWeatherData(mockWeatherData);
      setLoading(false);
    }, 1000);
  }, []);

  const getWeatherIcon = (condition: string, size = "w-8 h-8") => {
    const iconClass = `${size} text-current`;

    switch (condition) {
      case "sunny":
        return <Sun className={iconClass} />;
      case "partly-cloudy":
        return <Cloud className={iconClass} />;
      case "cloudy":
        return <Cloud className={iconClass} />;
      case "rainy":
        return <CloudRain className={iconClass} />;
      case "snowy":
        return <Snowflake className={iconClass} />;
      default:
        return <Sun className={iconClass} />;
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError("");

    // Simulate API call
    setTimeout(() => {
      if (searchQuery.toLowerCase().includes("error")) {
        setError("City not found. Please check the spelling and try again.");
        setWeatherData(null);
      } else {
        // Mock different data for different searches
        const mockData = {
          ...mockWeatherData,
          current: {
            ...mockWeatherData.current,
            location: searchQuery,
            temperature: Math.floor(Math.random() * 30) + 10,
          },
        };
        setWeatherData(mockData);
        setError("");
      }
      setLoading(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1
            className={`text-3xl font-bold ${
              darkMode ? "text-white" : "text-white"
            }`}
          >
            Weather App
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700 text-yellow-400"
                : "bg-white/20 hover:bg-white/30 text-white"
            }`}
          >
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div
            className={`relative flex gap-2 p-1 rounded-lg ${
              darkMode ? "bg-gray-800" : "bg-white/20 backdrop-blur-sm"
            }`}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search for a city..."
              className={`flex-1 px-4 py-3 bg-transparent rounded-lg focus:outline-none focus:ring-2 ${
                darkMode
                  ? "text-white placeholder-gray-400 focus:ring-blue-500"
                  : "text-white placeholder-white/70 focus:ring-white/50"
              }`}
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className={`px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 ${
                darkMode
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-white hover:bg-gray-100 text-gray-900"
              }`}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div
            className={`mb-8 p-4 rounded-lg flex items-center gap-3 ${
              darkMode
                ? "bg-red-900/50 text-red-200"
                : "bg-red-100 text-red-800"
            }`}
          >
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading State */}
        {loading && !weatherData && (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <Loader2
                className={`w-12 h-12 animate-spin mx-auto mb-4 ${
                  darkMode ? "text-blue-400" : "text-white"
                }`}
              />
              <p className={darkMode ? "text-gray-300" : "text-white"}>
                Loading weather data...
              </p>
            </div>
          </div>
        )}

        {/* Weather Content */}
        {weatherData && !loading && (
          <div className="space-y-6">
            {/* Current Weather Card */}
            <div
              className={`rounded-2xl p-6 ${
                darkMode
                  ? "bg-gray-800 border border-gray-700"
                  : "bg-white/20 backdrop-blur-sm border border-white/20"
              }`}
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-current opacity-70" />
                <span className="text-lg font-medium">
                  {weatherData.current.location}
                </span>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  {getWeatherIcon(weatherData.current.icon, "w-16 h-16")}
                  <div>
                    <div className="text-4xl font-bold">
                      {weatherData.current.temperature}°C
                    </div>
                    <div className="text-lg opacity-80">
                      {weatherData.current.condition}
                    </div>
                  </div>
                </div>
              </div>

              {/* Weather Details */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-sm opacity-70">Humidity</div>
                    <div className="font-semibold">
                      {weatherData.current.humidity}%
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Wind className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="text-sm opacity-70">Wind Speed</div>
                    <div className="font-semibold">
                      {weatherData.current.windSpeed} km/h
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-green-400" />
                  <div>
                    <div className="text-sm opacity-70">Visibility</div>
                    <div className="font-semibold">
                      {weatherData.current.visibility} km
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 bg-black/20 rounded-lg p-1">
              <button
                onClick={() => setActiveTab("daily")}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === "daily"
                    ? darkMode
                      ? "bg-gray-700 text-white"
                      : "bg-white text-gray-900"
                    : "text-current opacity-70 hover:opacity-100"
                }`}
              >
                5-Day Forecast
              </button>
              <button
                onClick={() => setActiveTab("hourly")}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === "hourly"
                    ? darkMode
                      ? "bg-gray-700 text-white"
                      : "bg-white text-gray-900"
                    : "text-current opacity-70 hover:opacity-100"
                }`}
              >
                Hourly Forecast
              </button>
            </div>

            {/* Forecast Content */}
            {activeTab === "daily" && (
              <div
                className={`rounded-2xl p-6 ${
                  darkMode
                    ? "bg-gray-800 border border-gray-700"
                    : "bg-white/20 backdrop-blur-sm border border-white/20"
                }`}
              >
                <h3 className="text-xl font-semibold mb-4">5-Day Forecast</h3>
                <div className="space-y-3">
                  {weatherData.forecast.map((day, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-3 border-b border-current/10 last:border-b-0"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        {getWeatherIcon(day.icon)}
                        <div>
                          <div className="font-medium">{day.date}</div>
                          <div className="text-sm opacity-70">
                            {day.condition}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-semibold">{day.high}°</div>
                          <div className="text-sm opacity-70">{day.low}°</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "hourly" && (
              <div
                className={`rounded-2xl p-6 ${
                  darkMode
                    ? "bg-gray-800 border border-gray-700"
                    : "bg-white/20 backdrop-blur-sm border border-white/20"
                }`}
              >
                <h3 className="text-xl font-semibold mb-4">Hourly Forecast</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {weatherData.hourly.map((hour, index) => (
                    <div
                      key={index}
                      className={`text-center p-4 rounded-lg ${
                        darkMode ? "bg-gray-700/50" : "bg-white/10"
                      }`}
                    >
                      <div className="text-sm opacity-70 mb-2">{hour.time}</div>
                      <div className="flex justify-center mb-2">
                        {getWeatherIcon(hour.condition)}
                      </div>
                      <div className="font-semibold">{hour.temp}°C</div>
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
};

export default WheatherApp;
