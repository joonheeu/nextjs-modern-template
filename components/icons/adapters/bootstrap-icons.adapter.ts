import type { IconAdapter, IconComponent } from "@/components/icons/types";

// Dependency 체크: react-bootstrap-icons 패키지가 설치되어 있는지 확인
let BootstrapIcons: Record<string, IconComponent> | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  BootstrapIcons = require("react-bootstrap-icons") as Record<
    string,
    IconComponent
  >;
} catch (error) {
  // 빌드 타임 에러를 위해 throw
  throw new Error(
    'BootstrapIcons adapter requires "react-bootstrap-icons" package. Please install it: pnpm add react-bootstrap-icons'
  );
}

/**
 * Bootstrap Icons 어댑터
 */
export class BootstrapIconsAdapter implements IconAdapter {
  name = "bootstrap-icons";

  private iconCache: Map<string, IconComponent> = new Map();
  private availableIconsCache: string[] | null = null;

  getIcon(iconName: string): IconComponent | undefined {
    // 캐시 확인
    if (this.iconCache.has(iconName)) {
      return this.iconCache.get(iconName);
    }

    // Bootstrap Icons에서 아이콘 찾기
    // react-bootstrap-icons는 PascalCase로 export (예: "House", "Person")
    const Icon = (BootstrapIcons as Record<string, IconComponent | undefined>)[
      iconName
    ];

    if (Icon !== undefined && Icon !== null) {
      // React 컴포넌트인지 확인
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
    if (this.availableIconsCache) {
      return this.availableIconsCache;
    }

    const icons: string[] = [];
    const bootstrapIcons = BootstrapIcons!;

    for (const key of Object.keys(bootstrapIcons)) {
      const value = bootstrapIcons[key];

      // React 컴포넌트인지 확인
      const isFunction = typeof value === "function";
      const isObject = typeof value === "object" && value !== null;
      const hasReactMarker =
        isObject &&
        ("$$typeof" in value ||
          "render" in value ||
          "type" in value ||
          "$$type" in value);

      // 내부 타입이나 함수는 제외
      if (
        (isFunction || hasReactMarker) &&
        !key.startsWith("_") &&
        key !== "default"
      ) {
        icons.push(key);
      }
    }

    this.availableIconsCache = icons;
    return icons;
  }
}

/**
 * Bootstrap Icons 아이콘 이름 타입
 * 의존성이 설치되어 있을 때만 타입 생성
 */
let bootstrapIconsIconNames: readonly string[] = [];
try {
  bootstrapIconsIconNames =
    new BootstrapIconsAdapter().getAvailableIcons() as readonly string[];
} catch {
  // 의존성이 없으면 빈 배열
  bootstrapIconsIconNames = [];
}
export type BootstrapIconsIconName = (typeof bootstrapIconsIconNames)[number];
