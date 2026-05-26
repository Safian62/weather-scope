export default function WeatherSkeleton() {
  return (
    <div className="bg-slate-800/40 animate-pulse border border-slate-700 rounded-2xl p-6 w-full max-w-md mx-auto mt-6">
      <div className="h-6 bg-slate-700 rounded w-1/2 mx-auto mb-4"></div>
      <div className="h-10 bg-slate-700 rounded w-1/3 mx-auto mb-4"></div>
      <div className="h-4 bg-slate-700 rounded w-2/3 mx-auto"></div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="h-10 bg-slate-700 rounded"></div>
        <div className="h-10 bg-slate-700 rounded"></div>
        <div className="h-10 bg-slate-700 rounded"></div>
      </div>
    </div>
  )
}