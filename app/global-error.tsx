"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Icons,
  toIconVariable,
  Feedback,
  Navigation,
  Status,
} from "@/components/icons";
import { toast } from "sonner";
import "@/styles/globals.css";

/**
 * Global Error Boundary
 *
 * 이 컴포넌트는 루트 레이아웃의 에러를 포함하여 전체 애플리케이션의 에러를 처리합니다.
 *
 * 중요:
 * - 반드시 'use client' 지시어가 필요합니다
 * - <html>과 <body> 태그를 포함해야 합니다
 * - metadata를 export할 수 없습니다
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [errorDetails, setErrorDetails] = useState<string>("");

  useEffect(() => {
    // 에러를 에러 리포팅 서비스에 로깅
    console.error("Global error:", error);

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
    <html lang="ko">
      <body>
        <div className="flex justify-center items-center bg-background p-4 min-h-screen">
          <div className="space-y-6 bg-card shadow-lg p-6 border rounded-lg w-full max-w-md">
            <div className="space-y-2 text-center">
              <div className="flex justify-center items-center bg-destructive/10 mx-auto rounded-full w-16 h-16">
                <Feedback.AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <h1 className="font-bold text-2xl">
                심각한 오류가 발생했습니다!
              </h1>
              <p className="text-muted-foreground text-sm">
                애플리케이션에서 치명적인 오류가 발생했습니다.
              </p>
            </div>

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
                  <pre className="bg-muted mt-2 p-3 rounded-md overflow-auto text-xs wrap-break-word whitespace-pre-wrap">
                    {errorDetails}
                  </pre>
                </div>
              </details>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}
