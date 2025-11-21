import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 예시: 특정 경로에 대한 리다이렉트
  // if (request.nextUrl.pathname === "/old-path") {
  //   return NextResponse.redirect(new URL("/new-path", request.url));
  // }

  // 예시: 헤더 추가
  const response = NextResponse.next();
  response.headers.set("x-custom-header", "custom-value");

  return response;
}

// 미들웨어가 실행될 경로 지정
export const config = {
  matcher: [
    /*
     * 다음을 제외한 모든 요청 경로와 일치:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

