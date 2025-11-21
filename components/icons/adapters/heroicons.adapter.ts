import type { IconAdapter, IconComponent } from "@/components/icons/types";

// Dependency 체크: @heroicons/react가 설치되어 있는지 확인
let HeroiconsSolid: Record<string, IconComponent> | null = null;
let HeroiconsOutline: Record<string, IconComponent> | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const solid = require("@heroicons/react/24/solid");
  const outline = require("@heroicons/react/24/outline");
  HeroiconsSolid = solid as Record<string, IconComponent>;
  HeroiconsOutline = outline as Record<string, IconComponent>;
} catch (error) {
  // 빌드 타임 에러를 위해 throw
  throw new Error(
    'Heroicons adapter requires "@heroicons/react" package. Please install it: pnpm add @heroicons/react'
  );
}

/**
 * Heroicons 어댑터
 * Heroicons는 solid와 outline 두 가지 스타일을 제공합니다.
 */
export class HeroiconsAdapter implements IconAdapter {
  name = "heroicons";

  private iconCache: Map<string, IconComponent> = new Map();
  private availableIconsCache: string[] | null = null;
  private iconLibraries: Record<string, Record<string, IconComponent>> = {
    solid: HeroiconsSolid!,
    outline: HeroiconsOutline!,
  };

  getIcon(iconName: string): IconComponent | undefined {
    // 캐시 확인
    if (this.iconCache.has(iconName)) {
      return this.iconCache.get(iconName);
    }

    // Heroicons는 "IconName" 형식 (예: "HomeIcon", "UserIcon")
    // 또는 "solid:IconName" / "outline:IconName" 형식 지원
    let iconKey = iconName;
    let library = "solid"; // 기본값

    if (iconName.includes(":")) {
      const [lib, name] = iconName.split(":", 2);
      library = lib;
      iconKey = name;
    }

    // Icon 접미사 추가 (Heroicons는 Icon 접미사를 사용)
    if (!iconKey.endsWith("Icon")) {
      iconKey = `${iconKey}Icon`;
    }

    const iconLibrary = this.iconLibraries[library];
    if (iconLibrary) {
      const Icon = iconLibrary[iconKey];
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
    }

    return undefined;
  }

  getAvailableIcons(): string[] {
    if (this.availableIconsCache) {
      return this.availableIconsCache;
    }

    const icons: string[] = [];

    // solid와 outline 모두에서 아이콘 수집
    for (const [libName, library] of Object.entries(this.iconLibraries)) {
      for (const key of Object.keys(library)) {
        const value = library[key];

        // React 컴포넌트인지 확인
        const isFunction = typeof value === "function";
        const isObject = typeof value === "object" && value !== null;
        const hasReactMarker =
          isObject &&
          ("$$typeof" in value ||
            "render" in value ||
            "type" in value ||
            "$$type" in value);

        if (isFunction || hasReactMarker) {
          // Icon 접미사 제거하여 저장
          const iconName = key.replace(/Icon$/, "");
          icons.push(iconName);
          // 스타일별로도 추가
          icons.push(`${libName}:${iconName}`);
        }
      }
    }

    this.availableIconsCache = [...new Set(icons)]; // 중복 제거
    return this.availableIconsCache;
  }
}

/**
 * Heroicons 아이콘 이름 타입
 * 의존성이 설치되어 있을 때만 타입 생성
 */
let heroiconsIconNames: readonly string[] = [];
try {
  heroiconsIconNames =
    new HeroiconsAdapter().getAvailableIcons() as readonly string[];
} catch {
  // 의존성이 없으면 빈 배열
  heroiconsIconNames = [];
}
export type HeroiconsIconName = (typeof heroiconsIconNames)[number];
