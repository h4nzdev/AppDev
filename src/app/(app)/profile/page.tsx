"use client";

import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import type { Appointment } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

function UserProfileCard() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Profile</CardTitle>
        <CardDescription>Your personal information.</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={`https://i.pravatar.cc/150?u=${user.email}`} />
          <AvatarFallback>{user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <p className="text-2xl font-semibold">{user.name}</p>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function AppointmentHistory() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const storedAppointments = JSON.parse(localStorage.getItem('clinic-flow-appointments') || '[]');
    const sortedAppointments = storedAppointments.sort((a: Appointment, b: Appointment) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setAppointments(sortedAppointments);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointment History</CardTitle>
        <CardDescription>A record of your past and upcoming appointments.</CardDescription>
      </CardHeader>
      <CardContent>
        {appointments.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date & Time</TableHead>
                <TableHead>Clinic</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map(apt => (
                <TableRow key={apt.id}>
                  <TableCell>{format(new Date(apt.date), 'PPP, p')}</TableCell>
                  <TableCell>{apt.clinic.name}</TableCell>
                  <TableCell>{apt.doctor.name}</TableCell>
                  <TableCell>
                    <Badge variant={new Date(apt.date) < new Date() ? "secondary" : "default"} className={new Date(apt.date) >= new Date() ? 'bg-green-500 text-white' : ''}>
                      {new Date(apt.date) < new Date() ? "Completed" : "Upcoming"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-muted-foreground text-center py-8">You have no appointments scheduled.</p>
        )}
      </CardContent>
    </Card>
  );
}


export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">User Profile</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
            <UserProfileCard />
        </div>
        <div className="lg:col-span-2">
            <AppointmentHistory />
        </div>
      </div>
    </div>
  );
}
