import UserTable from './components/user-table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function UsersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
        <CardDescription>
          View, add, and manage user profiles for facial recognition.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <UserTable />
      </CardContent>
    </Card>
  );
}
