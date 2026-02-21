import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function PopulationChart({
  data,
  type,
  onSelect,
}) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      {type === "line" ? (
        <LineChart data={data}>
          <XAxis dataKey="Year" />
           <YAxis
          width={90}
          tickFormatter={(value) =>
            (value / 1000000).toFixed(0) + "M"
          }
        />
         <Tooltip
          formatter={(value) =>
            new Intl.NumberFormat().format(value)
          }
        />
          <Line
            type="monotone"
            dataKey="Population"
            stroke="#2563eb"
            onClick={(data) => {
  if (data && data.activeLabel) {
    onSelect(data.activeLabel);
  }
}}
          />
        </LineChart>
      ) : (
        <BarChart data={data}>
          <XAxis dataKey="Year" />
         <YAxis
          width={90}
          tickFormatter={(value) =>
            (value / 1000000).toFixed(0) + "M"
          }
        />
          <Tooltip
          formatter={(value) =>
            new Intl.NumberFormat().format(value)
          }
        />
          <Bar
            dataKey="Population"
            fill="#2563eb"
            onClick={(e) => onSelect(e.activeLabel)}
          />
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}