import type { User, AttendanceRecord } from '@/types';
import { subDays, subHours } from 'date-fns';

export const users: User[] = [
  { id: '1', name: 'Sophia Davis', email: 'sophia.davis@example.com', avatar: 'https://picsum.photos/seed/user1/200/200', registeredAt: '2023-01-15' },
  { id: '2', name: 'Liam Wilson', email: 'liam.wilson@example.com', avatar: 'https://picsum.photos/seed/user2/200/200', registeredAt: '2023-01-20' },
  { id: '3', name: 'Olivia Martinez', email: 'olivia.martinez@example.com', avatar: 'https://picsum.photos/seed/user3/200/200', registeredAt: '2023-02-10' },
  { id: '4', name: 'Noah Thompson', email: 'noah.thompson@example.com', avatar: 'https://picsum.photos/seed/user4/200/200', registeredAt: '2023-02-12' },
  { id: '5', name: 'Ava Garcia', email: 'ava.garcia@example.com', avatar: 'https://picsum.photos/seed/user5/200/200', registeredAt: '2023-03-01' },
  { id: '6', name: 'James Rodriguez', email: 'james.rodriguez@example.com', avatar: 'https://picsum.photos/seed/user6/200/200', registeredAt: '2023-03-05' },
  { id: '7', name: 'Isabella Lee', email: 'isabella.lee@example.com', avatar: 'https://picsum.photos/seed/user7/200/200', registeredAt: '2023-04-11' },
  { id: '8', name: 'Benjamin Walker', email: 'benjamin.walker@example.com', avatar: 'https://picsum.photos/seed/user8/200/200', registeredAt: '2023-04-15' },
];

const now = new Date();

export const attendanceRecords: AttendanceRecord[] = [
  { id: 'att1', userId: '1', name: 'Sophia Davis', avatar: 'https://picsum.photos/seed/user1/200/200', checkInTime: subHours(now, 1), status: 'Present' },
  { id: 'att2', userId: '3', name: 'Olivia Martinez', avatar: 'https://picsum.photos/seed/user3/200/200', checkInTime: subHours(now, 2), status: 'Present' },
  { id: 'att3', userId: '5', name: 'Ava Garcia', avatar: 'https://picsum.photos/seed/user5/200/200', checkInTime: subHours(now, 0.5), status: 'Late' },
  
  { id: 'att4', userId: '1', name: 'Sophia Davis', avatar: 'https://picsum.photos/seed/user1/200/200', checkInTime: subDays(subHours(now, 3), 1), status: 'Present' },
  { id: 'att5', userId: '2', name: 'Liam Wilson', avatar: 'https://picsum.photos/seed/user2/200/200', checkInTime: subDays(subHours(now, 2), 1), status: 'Present' },
  { id: 'att6', userId: '4', name: 'Noah Thompson', avatar: 'https://picsum.photos/seed/user4/200/200', checkInTime: subDays(subHours(now, 1), 1), status: 'Present' },
  
  { id: 'att7', userId: '1', name: 'Sophia Davis', avatar: 'https://picsum.photos/seed/user1/200/200', checkInTime: subDays(subHours(now, 4), 2), status: 'Present' },
  { id: 'att8', userId: '3', name: 'Olivia Martinez', avatar: 'https://picsum.photos/seed/user3/200/200', checkInTime: subDays(subHours(now, 2), 2), status: 'Present' },
  { id: 'att9', userId: '5', name: 'Ava Garcia', avatar: 'https://picsum.photos/seed/user5/200/200', checkInTime: subDays(subHours(now, 1), 2), status: 'Late' },
  { id: 'att10', userId: '6', name: 'James Rodriguez', avatar: 'https://picsum.photos/seed/user6/200/200', checkInTime: subDays(subHours(now, 1), 2), status: 'Present' },
];
