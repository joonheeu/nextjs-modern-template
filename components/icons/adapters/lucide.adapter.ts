import type { IconAdapter, IconComponent } from "@/components/icons/types";

// Dependency 체크: lucide-react 패키지가 설치되어 있는지 확인
let LucideIcons: Record<string, IconComponent> | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  LucideIcons = require("lucide-react") as Record<string, IconComponent>;
} catch (error) {
  // 빌드 타임 에러를 위해 throw
  throw new Error(
    'Lucide adapter requires "lucide-react" package. Please install it: pnpm add lucide-react'
  );
}

/**
 * Lucide React 아이콘 라이브러리 어댑터
 */
export class LucideAdapter implements IconAdapter {
  name = "lucide";

  private iconCache: Map<string, IconComponent> = new Map();

  getIcon(iconName: string): IconComponent | undefined {
    // 캐시 확인
    if (this.iconCache.has(iconName)) {
      return this.iconCache.get(iconName);
    }

    // Lucide에서 아이콘 찾기
    const Icon = (LucideIcons as Record<string, IconComponent | undefined>)[
      iconName
    ];

    // Icon이 존재하는지 확인 (함수, 객체 모두 허용 - React.forwardRef는 객체)
    if (Icon !== undefined && Icon !== null) {
      // React 컴포넌트인지 확인
      // - 함수 타입: 일반 함수 컴포넌트
      // - 객체 타입: forwardRef로 래핑된 컴포넌트 ($$typeof, render, type 속성 중 하나 이상 존재)
      const isFunction = typeof Icon === "function";
      const isObject = typeof Icon === "object" && Icon !== null;
      const hasReactMarker =
        isObject &&
        ("$$typeof" in Icon ||
          "render" in Icon ||
          "type" in Icon ||
          "$$type" in Icon);

      if (isFunction || hasReactMarker) {
        this.iconCache.set(iconName, Icon as IconComponent);
        return Icon as IconComponent;
      }
    }

    return undefined;
  }

  getAvailableIcons(): string[] {
    return Object.keys(LucideIcons!).filter(
      (key) =>
        typeof (LucideIcons as Record<string, unknown>)[key] === "function" &&
        key !== "createLucideIcon" &&
        !key.startsWith("Icon")
    );
  }
}

/**
 * Lucide 아이콘 이름 타입
 * 의존성이 설치되어 있을 때만 타입 생성
 */
let lucideIconNames: readonly string[] = [];
try {
  lucideIconNames =
    new LucideAdapter().getAvailableIcons() as readonly string[];
} catch {
  // 의존성이 없으면 빈 배열
  lucideIconNames = [];
}
export type LucideIconName = (typeof lucideIconNames)[number];
