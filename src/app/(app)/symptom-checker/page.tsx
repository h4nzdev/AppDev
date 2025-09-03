"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Bot, Sparkles, AlertTriangle, Share2 } from 'lucide-react';
import { getDiagnosisAction } from './actions';
import { useToast } from '@/hooks/use-toast';


const formSchema = z.object({
  symptoms: z.string().min(10, { message: "Please describe your symptoms in at least 10 characters." }),
});

export default function SymptomCheckerPage() {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { symptoms: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    const { diagnosis, error } = await getDiagnosisAction(values.symptoms);
    if (diagnosis) {
      setResult(diagnosis);
    } else {
      setError(error);
    }
    setIsLoading(false);
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AI Symptom Checker Result',
          text: `Here's a potential diagnosis from the AI Symptom Checker: ${result}`,
          url: window.location.href,
        });
        toast({ title: 'Shared successfully!' });
      } catch (error) {
        toast({ title: 'Error sharing', description: 'Could not share the result.', variant: 'destructive' });
      }
    } else {
        navigator.clipboard.writeText(window.location.href);
        toast({ title: 'Link Copied!', description: 'URL copied to clipboard.' });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Bot className="h-10 w-10 text-primary" />
        <div>
            <h1 className="text-3xl font-bold font-headline">AI Symptom Checker</h1>
            <p className="text-muted-foreground">Describe your symptoms to get potential insights from our AI assistant.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Symptom Description</CardTitle>
          <CardDescription>Please provide as much detail as possible for a more accurate analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>My symptoms are...</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I have a persistent dry cough, a slight fever, and feel very tired..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Analyzing...' : 'Check Symptoms'}
                <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
            <CardContent className="p-6 flex items-center justify-center gap-4">
                <Bot className="h-8 w-8 animate-pulse text-primary" />
                <p className="text-muted-foreground">Our AI is analyzing your symptoms. Please wait...</p>
            </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              Potential Diagnosis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground/90">{result}</p>
            <div className="flex items-start gap-3 rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-yellow-800">
                <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm">
                    <strong>Disclaimer:</strong> This is an AI-generated analysis and not a substitute for professional medical advice. Please consult a healthcare provider for an accurate diagnosis and treatment plan.
                </p>
            </div>
          </CardContent>
           <CardFooter>
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share Result
            </Button>
          </CardFooter>
        </Card>
      )}

      {error && (
        <Card className="border-destructive">
            <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2">
                    <AlertTriangle />
                    Analysis Failed
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p>{error}</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
