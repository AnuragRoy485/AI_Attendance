'use client';

import * as React from 'react';
import { Upload, ScanFace, Check, X, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { User, AttendanceRecord } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';
import { recognizeFace } from '@/ai/flows/recognize-face';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useUsers } from '@/app/(dashboard)/users/user-context';

type ScanStatus = 'idle' | 'scanning' | 'success' | 'fail';

export default function FaceScanner() {
  const [imagePreview, setImagePreview] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<ScanStatus>('idle');
  const [matchedUser, setMatchedUser] = React.useState<User | null>(null);
  const [lastCheckin, setLastCheckin] = React.useState<AttendanceRecord | null>(null);
  const { toast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { users, addAttendanceRecord } = useUsers();

  const [lateTime, setLateTime] = React.useState('09:00');

  React.useEffect(() => {
    const savedTime = localStorage.getItem('lateTime');
    if (savedTime) {
      setLateTime(savedTime);
    }
  }, []);

  const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = event.target.value;
    setLateTime(newTime);
    localStorage.setItem('lateTime', newTime);
    toast({
      title: 'Settings Saved',
      description: `Late check-in time set to ${newTime}.`,
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setStatus('idle');
        setMatchedUser(null);
        setLastCheckin(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!imagePreview) {
      toast({
        title: 'No Image Selected',
        description: 'Please select an image to scan.',
        variant: 'destructive',
      });
      return;
    }

    setStatus('scanning');
    setMatchedUser(null);
    setLastCheckin(null);

    try {
      const result = await recognizeFace({ photoDataUri: imagePreview, users: users });
      if (result.match && result.user) {
        
        const now = new Date();
        const [hours, minutes] = lateTime.split(':').map(Number);
        const lateThreshold = new Date();
        lateThreshold.setHours(hours, minutes, 0, 0);

        const checkInStatus = now > lateThreshold ? 'Late' : 'Present';

        const newCheckin: AttendanceRecord = {
          id: `att_${Date.now()}`,
          userId: result.user.id,
          name: result.user.name,
          avatar: result.user.avatar,
          checkInTime: now,
          status: checkInStatus,
        };

        addAttendanceRecord(newCheckin);
        setMatchedUser(result.user);
        setLastCheckin(newCheckin);
        setStatus('success');
        toast({
          title: 'Attendance Marked',
          description: `${result.user.name} checked in as ${checkInStatus}.`,
        });

      } else {
        setStatus('fail');
        toast({
          title: 'Recognition Failed',
          description: 'Could not identify a user from the image. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Face recognition error:', error);
      setStatus('fail');
      toast({
        title: 'An Error Occurred',
        description: 'The face recognition service failed. Please try again later.',
        variant: 'destructive',
      });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const resetScanner = () => {
    setImagePreview(null);
    setStatus('idle');
    setMatchedUser(null);
    setLastCheckin(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
       <Card className="w-full max-w-sm">
        <CardContent className="pt-6">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="late-time">Mark 'Late' after:</Label>
            <Input type="time" id="late-time" value={lateTime} onChange={handleTimeChange} className="max-w-[150px]"/>
          </div>
        </CardContent>
      </Card>

      <div
        className="relative flex h-64 w-64 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/50 bg-muted/20 hover:bg-muted/40 transition-colors"
        onClick={handleUploadClick}
      >
        {imagePreview ? (
          <>
            <Image
              src={imagePreview}
              alt="Face preview"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
            {status === 'scanning' && (
              <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
                <div className="h-full w-full rounded-lg animate-scanning border-4 border-primary" />
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Upload className="h-8 w-8" />
            <span>Click to upload image</span>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      <div className="flex w-full max-w-sm flex-col gap-2 items-center">
        {status === 'idle' && imagePreview && (
          <Button onClick={handleScan} className="w-full">
            <ScanFace className="mr-2 h-4 w-4" />
            Scan to Check-in
          </Button>
        )}
        {status === 'scanning' && (
            <Button disabled className="w-full">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Scanning... Please Wait
            </Button>
        )}
        {(status === 'success' || status === 'fail') && (
            <Button onClick={resetScanner} variant="outline" className="w-full">
                Scan Another
            </Button>
        )}
      </div>

      {status === 'success' && matchedUser && lastCheckin && (
        <div className="mt-4 w-full max-w-sm rounded-lg border bg-background p-4 text-center">
            <Check className="mx-auto h-12 w-12 text-green-500" />
            <h3 className="mt-2 text-lg font-semibold">Match Found!</h3>
            <div className="mt-4 flex items-center gap-4 text-left">
                <Avatar className="h-16 w-16">
                    <AvatarImage src={matchedUser.avatar} alt={matchedUser.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{matchedUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-bold">{matchedUser.name}</p>
                    <p className="text-sm text-muted-foreground">{matchedUser.email}</p>
                    <p className={cn("text-sm font-semibold", lastCheckin.status === 'Late' ? 'text-destructive' : 'text-green-600')}>{lastCheckin.status}</p>
                    <p className="text-sm text-muted-foreground">Checked in at: {format(lastCheckin.checkInTime, "p")}</p>
                </div>
            </div>
        </div>
      )}
      {status === 'fail' && (
        <div className="mt-4 w-full max-w-sm rounded-lg border bg-background p-4 text-center">
            <X className="mx-auto h-12 w-12 text-destructive" />
            <h3 className="mt-2 text-lg font-semibold">No Match Found</h3>
            <p className="text-muted-foreground">Please try a different image or adjust lighting.</p>
        </div>
      )}
    </div>
  );
}
