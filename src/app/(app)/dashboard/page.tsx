"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Combobox } from "@/components/ui/combobox";
import { mockClinics } from "@/lib/mock-data";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Bot, BookOpen } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  const clinicOptions = mockClinics.map(clinic => ({
    value: clinic.id,
    label: `${clinic.name} - ${clinic.specialization}`,
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground">Let&apos;s manage your health appointments today.</p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Book an Appointment</CardTitle>
          <CardDescription>Select a clinic to view available doctors and schedule your visit.</CardDescription>
        </CardHeader>
        <CardContent>
          <Combobox
            options={clinicOptions}
            placeholder="Select a clinic..."
            emptyMessage="No clinic found."
            onSelect={(value) => {
              if (value) {
                router.push(`/clinics/${value}`);
              }
            }}
          />
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">AI Symptom Checker</CardTitle>
                <Bot className="h-6 w-6 text-primary" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Have a symptom? Get some initial insights from our AI assistant.</p>
                <Button asChild>
                    <Link href="/symptom-checker">
                        Check Symptoms <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">Health Knowledge Base</CardTitle>
                <BookOpen className="h-6 w-6 text-primary" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Read our latest articles and tips for a healthier lifestyle.</p>
                 <Button asChild>
                    <Link href="/health-tips">
                        Read Health Tips <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
