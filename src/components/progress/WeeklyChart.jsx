import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
export default function WeeklyChart({ data, labelKey = 'label', dataKey = 'value' }) {
  return <div className="chart-shell"><ResponsiveContainer width="100%" height={220}><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" /><XAxis dataKey={labelKey} stroke="rgba(255,255,255,0.55)" /><YAxis stroke="rgba(255,255,255,0.55)" allowDecimals={false} /><Tooltip contentStyle={{ background: '#111', border: '1px solid #2b2b2b', borderRadius: 12 }} /><Bar dataKey={dataKey} radius={[10, 10, 0, 0]} fill="#f5f5f5" /></BarChart></ResponsiveContainer></div>;
}
