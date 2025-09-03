import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";
import { mockHealthTips } from "@/lib/mock-data";

export default function HealthTipsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BookOpen className="h-10 w-10 text-primary" />
        <div>
            <h1 className="text-3xl font-bold font-headline">Health Tips & Knowledge Base</h1>
            <p className="text-muted-foreground">Stay informed with our collection of health articles.</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {mockHealthTips.map(tip => (
          <Card key={tip.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{tip.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{tip.content}</p>
            </CardContent>
            <CardFooter>
                <Badge variant="secondary">{tip.category}</Badge>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
