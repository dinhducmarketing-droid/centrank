"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function RankChart({
  data,
  name = "Position",
}: {
  data: { date: string; position: number }[];
  name?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
        <XAxis
          dataKey="date"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "var(--muted-foreground)" }}
        />
        {/* Lower position = better → reverse the axis */}
        <YAxis
          reversed
          domain={[1, "dataMax + 5"]}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "var(--muted-foreground)" }}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--card)",
            color: "var(--foreground)",
            fontSize: 12,
          }}
          labelStyle={{ color: "var(--foreground)" }}
        />
        <Line
          type="monotone"
          dataKey="position"
          name={name}
          stroke="var(--primary)"
          strokeWidth={2}
          dot={{ r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
