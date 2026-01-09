'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AttendanceChart from './components/attendance-chart';
import AttendanceReport from './components/attendance-report';
import { useUsers } from '../users/user-context';

export default function ReportsPage() {
  const { attendanceRecords } = useUsers();
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Attendance Overview</CardTitle>
          <CardDescription>
            A chart showing attendance trends over the last 7 days.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AttendanceChart records={attendanceRecords} />
        </CardContent>
      </Card>
      <AttendanceReport />
    </div>
  );
}
