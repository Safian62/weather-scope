# 🌤️ WeatherScope — Smart Weather Comparison Dashboard

A responsive web application that allows users to search multiple cities and compare real-time weather data visually using charts.

Built as part of the Dev Weekends Fellowship 2026 technical assessment.

---

## 🚀 Features

- Search weather by city name
- Add multiple cities for comparison
- Real-time weather data (temperature, humidity, wind)
- Weather condition cards with clean UI
- Comparison charts (Recharts)
- Loading skeletons for API delay handling
- Error handling for invalid input and API failures
- Responsive design (mobile + desktop)
- Clear all cities feature

---

## 🛠️ Tech Stack

- React (Vite)
- Tailwind CSS
- Recharts
- OpenWeather API

---

## 🔑 API Setup

This project uses OpenWeather API.

1. Create account:
https://openweathermap.org/api

2. Get API key

3. Create `.env` file in root:
VITE_WEATHER_API_KEY=your_api_key_here

---

## ▶️ How to Run

```bash
npm install
npm run dev

Then open:

http://localhost:5173

⚠️ Important Notes
API key must be active before use
App handles API errors and invalid cities gracefully
Multiple cities can be compared at once

📊 Key Feature

The main highlight is the multi-city weather comparison dashboard with charts, making it more useful than a standard weather app.

📦 Build Purpose

This project demonstrates:

API integration
State management
UI/UX design
Error handling
Data visualization