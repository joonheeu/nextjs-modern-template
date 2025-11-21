import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme";
import { Icons, Links, Navigation } from "@/components/icons";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center p-8 min-h-screen">
      <div className="top-4 right-4 absolute">
        <ThemeToggle />
      </div>

      <main className="space-y-8 w-full max-w-4xl">
        <div className="space-y-4 text-center">
          <h1 className="font-bold text-4xl tracking-tight">
            Next.js 15 Template
          </h1>
          <p className="text-muted-foreground text-lg">
            Next.js 15 App Router + TypeScript + Tailwind CSS + shadcn/ui
          </p>
        </div>

        <div className="gap-4 grid md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Next.js 15</CardTitle>
              <CardDescription>
                App Router with React Server Components
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                최신 Next.js 15의 App Router를 사용하여 서버 컴포넌트와
                클라이언트 컴포넌트를 효율적으로 관리합니다.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>shadcn/ui</CardTitle>
              <CardDescription>30+ 재사용 가능한 컴포넌트</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Radix UI 기반의 접근성 높은 컴포넌트 라이브러리로 빠르게 UI를
                구축할 수 있습니다.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>TypeScript</CardTitle>
              <CardDescription>타입 안정성 보장</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                엄격한 타입 체크로 런타임 에러를 방지하고 개발 생산성을
                높입니다.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center gap-4">
          <Button asChild>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Links.Globe className="mr-2 w-4 h-4" />
              Next.js 문서
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://ui.shadcn.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Links.ExternalLink className="mr-2 w-4 h-4" />
              shadcn/ui 문서
            </a>
          </Button>
        </div>
      </main>
    </div>
  );
}
