import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import RecentCheckins from '../dashboard/components/recent-checkins';
import FaceScanner from './components/face-scanner';

export default function AttendancePage() {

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
        <RecentCheckins />
      </div>
    </div>
  );
}
