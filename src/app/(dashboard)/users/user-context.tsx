'use client';

import * as React from 'react';
import type { User, AttendanceRecord } from '@/types';
import { users as initialUsers, attendanceRecords as initialAttendanceRecords } from '@/lib/data';

type UserContextType = {
  users: User[];
  attendanceRecords: AttendanceRecord[];
  addUser: (user: User) => void;
  deleteUser: (userId: string) => void;
  addAttendanceRecord: (record: AttendanceRecord) => void;
};

const UserContext = React.createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = React.useState<User[]>(initialUsers);
  const [attendanceRecords, setAttendanceRecords] = React.useState<AttendanceRecord[]>(initialAttendanceRecords);

  const addUser = (user: User) => {
    setUsers((prevUsers) => [...prevUsers, user]);
  };

  const deleteUser = (userId: string) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
  };
  
  const addAttendanceRecord = (record: AttendanceRecord) => {
    setAttendanceRecords((prevRecords) => [...prevRecords, record]);
  };


  return (
    <UserContext.Provider value={{ users, attendanceRecords, addUser, deleteUser, addAttendanceRecord }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = React.useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
}
