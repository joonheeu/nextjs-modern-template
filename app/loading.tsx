import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Icons, Status } from "@/components/icons";

/**
 * Loading UI
 *
 * 이 컴포넌트는 Suspense 경계 내에서 자동으로 표시됩니다.
 *
 * 특징:
 * - 서버 컴포넌트로 작성할 수 있습니다
 * - 즉시 표시되는 로딩 상태를 제공합니다
 * - Skeleton, Spinner 등 어떤 UI든 사용 가능합니다
 */
export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center p-8 min-h-screen">
      <div className="space-y-8 w-full max-w-4xl">
        <div className="space-y-4 text-center">
          <div className="flex justify-center items-center mx-auto mb-4 w-16 h-16">
            <Status.RefreshCw className="w-8 h-8 text-muted-foreground animate-spin" />
          </div>
          <Skeleton className="mx-auto w-64 h-10" />
          <Skeleton className="mx-auto w-96 h-6" />
        </div>

        <div className="gap-4 grid md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="w-32 h-6" />
                <Skeleton className="mt-2 w-48 h-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="w-full h-20" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
