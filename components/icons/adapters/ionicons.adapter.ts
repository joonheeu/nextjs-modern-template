import type { IconAdapter, IconComponent } from "@/components/icons/types";
import { createElement } from "react";

// Dependency 체크: ionicons 패키지가 설치되어 있는지 확인
let Icons: Record<string, any> | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  Icons = require("ionicons/icons") as Record<string, any>;
} catch (error) {
  // 빌드 타임 에러를 위해 throw
  throw new Error(
    'Ionicons adapter requires "ionicons" package. Please install it: pnpm add ionicons'
  );
}

/**
 * Ionicons 어댑터
 * Ionicons는 SVG 경로 데이터를 제공하는 패키지입니다.
 * 아이콘 데이터를 가져와서 SVG 컴포넌트로 변환합니다.
 */
export class IoniconsAdapter implements IconAdapter {
  name = "ionicons";

  private iconCache: Map<string, IconComponent> = new Map();
  private availableIconsCache: string[] | null = null;

  getIcon(iconName: string): IconComponent | undefined {
    // 캐시 확인
    if (this.iconCache.has(iconName)) {
      return this.iconCache.get(iconName);
    }

    // Ionicons는 SVG 경로 데이터를 제공
    const iconData = Icons![iconName];

    if (iconData && iconData.paths) {
      // SVG 컴포넌트 생성 (createElement 사용)
      const IconComponent = (props: any) => {
        const { className, ...restProps } = props;
        return createElement(
          "svg",
          {
            viewBox: iconData.viewBox || "0 0 512 512",
            className,
            ...restProps,
          },
          iconData.paths.map((path: string, index: number) =>
            createElement("path", {
              key: index,
              d: path,
              fill: "currentColor",
            })
          )
        );
      };

      this.iconCache.set(iconName, IconComponent as IconComponent);
      return IconComponent as IconComponent;
    }

    return undefined;
  }

  getAvailableIcons(): string[] {
    if (this.availableIconsCache) {
      return this.availableIconsCache;
    }

    const icons: string[] = [];
    for (const key of Object.keys(Icons!)) {
      if (key !== "default") {
        icons.push(key);
      }
    }

    this.availableIconsCache = icons;
    return icons;
  }
}

/**
 * Ionicons 아이콘 이름 타입
 * 의존성이 설치되어 있을 때만 타입 생성
 */
let ioniconsIconNames: readonly string[] = [];
try {
  ioniconsIconNames = new IoniconsAdapter().getAvailableIcons() as readonly string[];
} catch {
  // 의존성이 없으면 빈 배열
  ioniconsIconNames = [];
}
export type IoniconsIconName = (typeof ioniconsIconNames)[number];
