/**
 * Global Not Found Page
 * 
 * 이 파일은 Next.js의 experimental.globalNotFound 옵션이 활성화되어 있을 때 사용됩니다.
 * 
 * 특징:
 * - 전체 애플리케이션의 404 페이지를 정의합니다
 * - <html>과 <body> 태그를 포함해야 합니다
 * - metadata를 export할 수 있습니다
 * 
 * 사용하려면 next.config.ts에 다음을 추가하세요:
 * 
 * ```ts
 * const nextConfig = {
 *   experimental: {
 *     globalNotFound: true,
 *   },
 * }
 * ```
 */

import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Feedback, Navigation, Files } from "@/components/icons";
import Link from "next/link";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
          <Card className="max-w-md w-full">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Feedback.AlertCircle className="h-8 w-8 text-muted-foreground" />
              </div>
              <CardTitle className="text-4xl">404</CardTitle>
              <CardDescription className="text-lg">Page Not Found</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
              <p className="text-sm text-muted-foreground">
                The page you are looking for does not exist or has been moved.
              </p>
              <div className="flex flex-col gap-2">
                <Button asChild>
                  <Link href="/">
                    <Navigation.Home className="mr-2 h-4 w-4" />
                    Go Home
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/examples">
                    <Files.File className="mr-2 h-4 w-4" />
                    View Examples
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </body>
    </html>
  );
}

