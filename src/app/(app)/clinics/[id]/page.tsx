"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { mockClinics } from '@/lib/mock-data';
import type { Clinic, Doctor, Appointment } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star, MapPin, User, Stethoscope } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

function ClinicReviews({ clinic }: { clinic: Clinic }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Patient Reviews</CardTitle>
        <CardDescription>What others are saying about {clinic.name}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {clinic.reviews.map(review => (
          <div key={review.id} className="flex items-start gap-4">
            <Avatar>
              <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold">{review.userName}</p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{review.comment}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}


function AppointmentScheduler({ clinic }: { clinic: Clinic }) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const storedAppointments = JSON.parse(localStorage.getItem('clinic-flow-appointments') || '[]');
    setAppointments(storedAppointments);
  }, []);

  const getAvailableTimes = () => {
    if (!selectedDoctor) return [];
    const morningTimes = ['09:00', '10:00', '11:00'];
    const afternoonTimes = ['14:00', '15:00', '16:00', '17:00'];

    let times: string[] = [];
    if (selectedDoctor.availability === 'morning') times = morningTimes;
    else if (selectedDoctor.availability === 'afternoon') times = afternoonTimes;
    else if (selectedDoctor.availability === 'all-day') times = [...morningTimes, ...afternoonTimes];
    
    return times;
  };

  const handleBooking = () => {
    if (!user || !selectedDoctor || !date || !selectedTime) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a doctor, date, and time.' });
      return;
    }

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      clinic,
      doctor: selectedDoctor,
      date: new Date(`${format(date, 'yyyy-MM-dd')}T${selectedTime}`),
      user,
    };

    const updatedAppointments = [...appointments, newAppointment];
    localStorage.setItem('clinic-flow-appointments', JSON.stringify(updatedAppointments));
    setAppointments(updatedAppointments);
    toast({ title: 'Success', description: `Appointment booked with ${selectedDoctor.name} on ${format(date, 'PPP')} at ${selectedTime}.` });

    setSelectedDoctor(null);
    setDate(new Date());
    setSelectedTime('');
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Schedule an Appointment</CardTitle>
        <CardDescription>Choose a doctor, date, and time for your visit.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <label className="text-sm font-medium">Select a Doctor</label>
          <Select onValueChange={(docId) => setSelectedDoctor(clinic.doctors.find(d => d.id === docId) || null)}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a doctor" />
            </SelectTrigger>
            <SelectContent>
              {clinic.doctors.map(doc => (
                <SelectItem key={doc.id} value={doc.id}>{doc.name} - {doc.specialization}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedDoctor && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
                disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
              />
            </div>
            <div className="space-y-4">
              <h3 className="font-medium">Available Times for {date ? format(date, 'PPP') : ''}</h3>
              <div className="grid grid-cols-2 gap-2">
                {getAvailableTimes().map(time => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? 'default' : 'outline'}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        <Button onClick={handleBooking} disabled={!selectedDoctor || !date || !selectedTime} className="w-full">
          Book Appointment
        </Button>
      </CardContent>
    </Card>
  );
}


export default function ClinicDetailPage() {
  const params = useParams();
  const clinicId = params.id;
  const [clinic, setClinic] = useState<Clinic | null>(null);

  useEffect(() => {
    const foundClinic = mockClinics.find(c => c.id === clinicId);
    setClinic(foundClinic || null);
  }, [clinicId]);

  if (!clinic) {
    return <div>Loading clinic details or clinic not found...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold font-headline">{clinic.name}</h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <div className="flex items-center gap-1.5"><Stethoscope className="h-4 w-4" />{clinic.specialization}</div>
          <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{clinic.address}</div>
        </div>
      </div>

      <AppointmentScheduler clinic={clinic} />

      <ClinicReviews clinic={clinic} />
    </div>
  );
}
