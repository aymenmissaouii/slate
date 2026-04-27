import { FileText } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function TemplatesPage() {
  return (
    <div className="container mx-auto max-w-7xl space-y-8">
      <div className="space-y-2">
        <h1 className="flex items-center gap-3 text-3xl font-bold">
          <FileText className="h-8 w-8" />
          Templates
        </h1>
        <p className="text-muted-foreground">
          Create and manage proposal templates for faster workflow
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            Template management functionality will be available in the next
            release
          </CardDescription>
        </CardHeader>
        <CardContent className="py-12 text-center">
          <div className="text-muted-foreground">
            <FileText className="mx-auto mb-4 h-12 w-12 opacity-50" />
            <p>Templates feature is in development</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
