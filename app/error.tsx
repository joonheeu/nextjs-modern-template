"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Icons,
  toIconVariable,
  Feedback,
  Navigation,
  Status,
} from "@/components/icons";
import { toast } from "sonner";

/**
 * Error Boundary
 *
 * 이 컴포넌트는 해당 세그먼트와 하위 세그먼트의 에러를 처리합니다.
 *
 * 특징:
 * - 'use client' 지시어가 필요합니다
 * - error와 reset props를 받습니다
 * - metadata를 export할 수 없습니다
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [errorDetails, setErrorDetails] = useState<string>("");

  useEffect(() => {
    // 에러를 에러 리포팅 서비스에 로깅
    console.error("Error boundary caught:", error);

    // 에러 상세 정보 포맷팅
    const details = [
      `에러 메시지: ${error.message}`,
      error.digest && `에러 ID: ${error.digest}`,
      error.stack && `\n스택 트레이스:\n${error.stack}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    setErrorDetails(details);
  }, [error]);

  const copyErrorDetails = async () => {
    try {
      await navigator.clipboard.writeText(errorDetails);
      toast.success("에러 정보가 클립보드에 복사되었습니다");
    } catch (err) {
      toast.error("복사에 실패했습니다");
    }
  };

  return (
    <div className="flex justify-center items-center p-4 min-h-screen">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center bg-destructive/10 mx-auto mb-4 rounded-full w-16 h-16">
            <Feedback.AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <CardTitle>문제가 발생했습니다!</CardTitle>
          <CardDescription>
            페이지를 렌더링하는 중 오류가 발생했습니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error.digest && (
            <div className="bg-muted p-3 rounded-md">
              <div className="flex justify-between items-center">
                <p className="font-mono text-muted-foreground text-xs">
                  에러 ID: {error.digest}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyErrorDetails}
                  className="px-2 h-6"
                >
                  {(() => {
                    const CopyIcon = toIconVariable("Copy");
                    return CopyIcon ? (
                      <CopyIcon className="w-3 h-3" />
                    ) : (
                      <Icons.File className="w-3 h-3" />
                    );
                  })()}
                </Button>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Button onClick={reset} className="w-full">
              <Status.RefreshCw className="mr-2 w-4 h-4" />
              다시 시도
            </Button>
            <Button
              variant="outline"
              onClick={() => (window.location.href = "/")}
              className="w-full"
            >
              <Navigation.Home className="mr-2 w-4 h-4" />
              홈으로 이동
            </Button>
          </div>
          {process.env.NODE_ENV === "development" && (
            <details className="mt-4">
              <summary className="font-medium text-muted-foreground text-sm cursor-pointer">
                에러 상세 정보 (개발 모드 전용)
              </summary>
              <div className="space-y-2 mt-2">
                <div className="flex justify-between items-center">
                  <p className="text-muted-foreground text-xs">
                    에러 정보를 복사하려면 아래 버튼을 클릭하세요
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyErrorDetails}
                    className="h-7"
                  >
                    {(() => {
                      const CopyIcon = toIconVariable("Copy");
                      return CopyIcon ? (
                        <>
                          <CopyIcon className="mr-2 w-3 h-3" />
                          복사
                        </>
                      ) : (
                        <>
                          <Icons.File className="mr-2 w-3 h-3" />
                          복사
                        </>
                      );
                    })()}
                  </Button>
                </div>
                <pre className="bg-muted p-3 rounded-md overflow-auto text-xs wrap-break-word whitespace-pre-wrap">
                  {errorDetails}
                </pre>
              </div>
            </details>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
