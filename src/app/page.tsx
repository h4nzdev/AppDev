import { Button } from "@/components/ui/button";
import { Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/1920/1080"
          alt="Healthcare professional"
          data-ai-hint="healthcare professional"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      </div>
      <div className="relative z-10 flex h-screen flex-col items-center justify-center text-center">
        <div className="mb-4 flex items-center gap-3">
          <Stethoscope className="h-12 w-12 text-primary" />
          <h1 className="font-headline text-6xl font-bold tracking-tight text-foreground">
            ClinicFlow
          </h1>
        </div>
        <p className="font-body mt-2 max-w-2xl text-xl text-foreground/80">
          Your Health, Your Schedule. Simplified.
        </p>
        <p className="font-body mt-4 max-w-2xl text-lg text-foreground/70">
          Effortlessly book appointments, check your symptoms with our AI, and
          manage your health journey all in one place.
        </p>
        <Button asChild size="lg" className="mt-8 text-lg">
          <Link href="/dashboard">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
