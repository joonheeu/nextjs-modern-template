import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Navigation, Files, Feedback } from "@/components/icons";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex justify-center items-center p-4 min-h-screen">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center bg-muted mx-auto mb-4 rounded-full w-16 h-16">
            <Feedback.AlertCircle className="w-8 h-8 text-muted-foreground" />
          </div>
          <CardTitle className="text-4xl">404</CardTitle>
          <CardDescription className="text-lg">Page Not Found</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-muted-foreground text-sm">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="flex flex-col gap-2">
            <Button asChild>
              <Link href="/">
                <Navigation.Home className="mr-2 w-4 h-4" />
                Go Home
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/examples">
                <Files.File className="mr-2 w-4 h-4" />
                View Examples
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
