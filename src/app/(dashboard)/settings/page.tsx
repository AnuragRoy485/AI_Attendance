'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  const { toast } = useToast();
  const [lateTime, setLateTime] = React.useState('09:00');

  React.useEffect(() => {
    const savedTime = localStorage.getItem('lateTime');
    if (savedTime) {
      setLateTime(savedTime);
    }
  }, []);

  const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLateTime(event.target.value);
  };
  
  const handleSave = () => {
    localStorage.setItem('lateTime', lateTime);
    toast({
      title: 'Settings Saved',
      description: `Late check-in time set to ${lateTime}.`,
    });
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Attendance Settings</CardTitle>
          <CardDescription>
            Configure the time for marking attendance status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="late-time">Mark 'Late' after</Label>
              <Input 
                id="late-time" 
                type="time" 
                value={lateTime}
                onChange={handleTimeChange}
                className="w-[150px]"
              />
            </div>
            <Button onClick={handleSave} className="w-fit">Save Settings</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
