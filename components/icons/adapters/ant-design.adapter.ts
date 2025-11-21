import type { IconAdapter, IconComponent } from "@/components/icons/types";

// Dependency 체크: @ant-design/icons 패키지가 설치되어 있는지 확인
let AntIcons: Record<string, IconComponent> | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  AntIcons = require("@ant-design/icons") as Record<string, IconComponent>;
} catch (error) {
  // 빌드 타임 에러를 위해 throw
  throw new Error(
    'AntDesign adapter requires "@ant-design/icons" package. Please install it: pnpm add @ant-design/icons'
  );
}

/**
 * Ant Design Icons 어댑터
 */
export class AntDesignAdapter implements IconAdapter {
  name = "ant-design";

  private iconCache: Map<string, IconComponent> = new Map();
  private availableIconsCache: string[] | null = null;

  getIcon(iconName: string): IconComponent | undefined {
    // 캐시 확인
    if (this.iconCache.has(iconName)) {
      return this.iconCache.get(iconName);
    }

    // Ant Design Icons는 여러 스타일을 제공합니다
    // 기본적으로 Outlined 스타일을 사용하고, 필요시 접미사 추가
    const iconVariants = [
      iconName, // 원본 이름
      `${iconName}Outlined`, // Outlined 스타일
      `${iconName}Filled`, // Filled 스타일
      `${iconName}TwoTone`, // TwoTone 스타일
    ];

    for (const variant of iconVariants) {
      const Icon = (AntIcons as Record<string, IconComponent | undefined>)[
        variant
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
    }

    return undefined;
  }

  getAvailableIcons(): string[] {
    if (this.availableIconsCache) {
      return this.availableIconsCache;
    }

    const icons: string[] = [];
    const antIcons = AntIcons!;

    for (const key of Object.keys(antIcons)) {
      const value = antIcons[key];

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
        key !== "default" &&
        !key.endsWith("Outlined") &&
        !key.endsWith("Filled") &&
        !key.endsWith("TwoTone")
      ) {
        // 접미사 제거하여 기본 이름만 저장
        const baseName = key
          .replace(/Outlined$/, "")
          .replace(/Filled$/, "")
          .replace(/TwoTone$/, "");
        if (!icons.includes(baseName)) {
          icons.push(baseName);
        }
      }
    }

    this.availableIconsCache = icons;
    return icons;
  }
}

/**
 * Ant Design 아이콘 이름 타입
 * 의존성이 설치되어 있을 때만 타입 생성
 */
let antDesignIconNames: readonly string[] = [];
try {
  antDesignIconNames = new AntDesignAdapter().getAvailableIcons() as readonly string[];
} catch {
  // 의존성이 없으면 빈 배열
  antDesignIconNames = [];
}
export type AntDesignIconName = (typeof antDesignIconNames)[number];

