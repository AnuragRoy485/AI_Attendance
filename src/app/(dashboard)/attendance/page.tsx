import { attendanceRecords } from '@/lib/data';
import RecentCheckins from '../dashboard/components/recent-checkins';
import FaceScanner from './components/face-scanner';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AttendancePage() {
  const today = new Date();
  const todaysCheckins = attendanceRecords.filter(
    (r) => r.checkInTime.toDateString() === today.toDateString()
  );

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>Attendance Check-in</CardTitle>
          <CardDescription>
            Set the late time threshold and upload an image to mark attendance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FaceScanner />
        </CardContent>
      </Card>
      <div className="lg:col-span-3">
        <RecentCheckins records={todaysCheckins} />
      </div>
    </div>
  );
}
