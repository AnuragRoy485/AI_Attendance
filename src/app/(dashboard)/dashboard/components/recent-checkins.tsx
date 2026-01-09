'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';
import { useUsers } from '../../users/user-context';

export default function RecentCheckins() {
  const { attendanceRecords } = useUsers();
  
  const today = new Date();
  const todaysCheckins = attendanceRecords.filter(
    (r) => r.checkInTime.toDateString() === today.toDateString()
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Check-ins</CardTitle>
        <CardDescription>
          A list of users who checked in today.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {todaysCheckins.length > 0 ? (
              todaysCheckins
                .sort((a, b) => b.checkInTime.getTime() - a.checkInTime.getTime())
                .map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={record.avatar} alt="Avatar" data-ai-hint="person portrait" />
                        <AvatarFallback>{record.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{record.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={record.status === 'Present' ? 'secondary' : 'destructive'}
                    >
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {format(record.checkInTime, 'hh:mm a')}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No check-ins today.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
