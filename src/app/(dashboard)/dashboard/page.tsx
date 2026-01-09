import Link from 'next/link';
import { ArrowUpRight, CheckCircle, Users, XCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { users, attendanceRecords } from '@/lib/data';
import StatCard from './components/stat-card';
import RecentCheckins from './components/recent-checkins';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DashboardPage() {
  const today = new Date();
  const todaysCheckins = attendanceRecords.filter(
    (r) => r.checkInTime.toDateString() === today.toDateString()
  );
  const presentToday = todaysCheckins.length;
  const totalUsers = users.length;
  const absentToday = totalUsers - presentToday;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={totalUsers.toString()}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
          description="Total registered users in the system"
        />
        <StatCard
          title="Present Today"
          value={presentToday.toString()}
          icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />}
          description={`${Math.round(
            (presentToday / totalUsers) * 100
          )}% of users checked in`}
        />
        <StatCard
          title="Absent Today"
          value={absentToday.toString()}
          icon={<XCircle className="h-4 w-4 text-muted-foreground" />}
          description={`${Math.round(
            (absentToday / totalUsers) * 100
          )}% of users are absent`}
        />
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>Check-in Now</CardTitle>
            <CardDescription>
              Ready to start your day? Go to the attendance page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="sm" className="w-full" asChild>
              <Link href="/attendance">
                Go to Attendance
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      <div>
        <RecentCheckins records={todaysCheckins} />
      </div>
    </div>
  );
}
