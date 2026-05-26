import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function WeatherChart({ data }) {
  const chartData = data.map((item) => ({
    city: item.name,
    temp: item.main.temp,
    humidity: item.main.humidity,
    wind: item.wind.speed,
  }));

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-4 mt-10">
      <h2 className="text-xl font-bold mb-4 text-center">
        Weather Comparison Chart
      </h2>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="city" stroke="#ccc" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="temp" fill="#3b82f6" name="Temp (°C)" />
            <Bar dataKey="humidity" fill="#22c55e" name="Humidity %" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
