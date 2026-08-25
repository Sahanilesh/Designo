"use client";

import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { DailyHours } from "@/types";
import { Clock, TrendingUp } from "lucide-react";

interface HoursSpentChartProps {
  data: DailyHours[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: DailyHours }>;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="bg-ink-title text-white text-xs px-3 py-2 rounded-xl shadow-xl border border-surface-border/20 backdrop-blur-md">
        <p className="font-bold text-brand-400">{item.day}</p>
        <p className="font-semibold text-white mt-0.5">{item.hours} hours spent</p>
        <p className="text-[10px] text-gray-400 mt-0.5">Target: {item.targetHours}h/day</p>
      </div>
    );
  }
  return null;
};

export function HoursSpentChart({ data }: HoursSpentChartProps) {
  const [timeframe, setTimeframe] = useState("This Week");

  const totalHours = data.reduce((acc, curr) => acc + curr.hours, 0);
  const avgHours = (totalHours / data.length).toFixed(1);

  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-500" />
              Hours Spent
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-bold">
              <TrendingUp className="w-3 h-3" />
              +14% vs last week
            </span>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="text-xs font-semibold bg-surface-canvas border border-surface-border rounded-lg px-2 py-1 text-ink-body outline-none hover:border-brand-300 transition-colors"
            >
              <option value="This Week">This Week</option>
              <option value="Last Week">Last Week</option>
              <option value="This Month">This Month</option>
            </select>
          </div>
        </div>

        {/* Chart Canvas */}
        <div className="h-52 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#667085", fontSize: 12, fontWeight: 500 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#98A2B3", fontSize: 11 }}
                domain={[0, 6]}
                ticks={[0, 2, 4, 6]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255, 91, 38, 0.05)", radius: 8 }} />
              <Bar dataKey="hours" radius={[8, 8, 4, 4]} barSize={26}>
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.isPeak ? "#FF5B26" : "#FED7C7"}
                    className="transition-colors hover:fill-brand-600 duration-200"
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="mt-4 pt-3 border-t border-surface-divider flex items-center justify-between text-xs">
        <span className="text-ink-muted font-medium">
          Total: <b className="text-ink-title">{totalHours.toFixed(1)} hrs</b>
        </span>
        <span className="text-ink-muted font-medium">
          Daily Average: <b className="text-brand-600">{avgHours} hrs/day</b>
        </span>
      </div>
    </div>
  );
}
