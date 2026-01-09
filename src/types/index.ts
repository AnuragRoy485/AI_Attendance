export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  registeredAt: string;
};

export type AttendanceRecord = {
  id: string;
  userId: string;
  name:string;
  avatar: string;
  checkInTime: Date;
  status: 'Present' | 'Late';
};
