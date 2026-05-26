export default function WeatherCard({ data }) {
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 w-full max-w-md mx-auto mt-6 shadow-lg backdrop-blur">
      <div className="text-center">
        <h2 className="text-2xl font-bold">{data.name}</h2>
        <p className="text-slate-300">{data.sys.country}</p>

        <div className="mt-4 text-5xl font-bold">
          {Math.round(data.main.temp)}°C
        </div>

        <p className="text-slate-300 mt-2 capitalize">
          {data.weather[0].description}
        </p>

        <div className="grid grid-cols-3 gap-4 mt-6 text-sm">
          <div>
            <p className="text-slate-400">Humidity</p>
            <p>{data.main.humidity}%</p>
          </div>

          <div>
            <p className="text-slate-400">Wind</p>
            <p>{data.wind.speed} m/s</p>
          </div>

          <div>
            <p className="text-slate-400">Pressure</p>
            <p>{data.main.pressure} hPa</p>
          </div>
        </div>
      </div>
    </div>
  )
}