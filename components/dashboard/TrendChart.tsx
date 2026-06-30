"use client";

import {
  AreaChart,
  Area,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface TrendPoint {
  period: string;
  value: number;
}

interface TrendChartProps {
  data: TrendPoint[];
  color?: string;
}

export function TrendChart({ data, color = "#71717a" }: TrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={36}>
      <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#grad-${color.replace("#", "")})`}
          dot={false}
          isAnimationActive={true}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            return (
              <div className="rounded border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-700 shadow-sm">
                {payload[0].payload.period}: <span className="font-semibold">{payload[0].value}%</span>
              </div>
            );
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
