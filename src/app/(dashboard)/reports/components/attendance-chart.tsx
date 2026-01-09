'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { subDays, format } from 'date-fns';
import { AttendanceRecord } from '@/types';

type AttendanceChartProps = {
  records: AttendanceRecord[];
};

export default function AttendanceChart({ records }: AttendanceChartProps) {
  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), i)).reverse();

  const data = last7Days.map(day => {
    const dayString = format(day, 'yyyy-MM-dd');
    const checkinsOnDay = records.filter(
      record => format(record.checkInTime, 'yyyy-MM-dd') === dayString
    ).length;
    return {
      name: format(day, 'MMM d'),
      total: checkinsOnDay,
    };
  });

  return (
    <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
            <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
            />
            <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
                allowDecimals={false}
            />
            <Tooltip
            contentStyle={{
                background: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
            }}
            />
            <Bar
            dataKey="total"
            fill="hsl(var(--primary))"
            radius={[4, 4, 0, 0]}
            />
        </BarChart>
        </ResponsiveContainer>
    </div>
  );
}
