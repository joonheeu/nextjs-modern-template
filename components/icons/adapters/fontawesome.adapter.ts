import type { IconAdapter, IconComponent } from "@/components/icons/types";
import { createElement } from "react";

// Dependency 체크: Font Awesome 패키지들이 설치되어 있는지 확인
let library: any;
let fas: any;
let FontAwesomeIcon: any;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const fontawesomeSvgCore = require("@fortawesome/fontawesome-svg-core");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const freeSolidSvgIcons = require("@fortawesome/free-solid-svg-icons");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const reactFontawesome = require("@fortawesome/react-fontawesome");
  library = fontawesomeSvgCore.library;
  fas = freeSolidSvgIcons.fas;
  FontAwesomeIcon = reactFontawesome.FontAwesomeIcon;

  // Font Awesome 아이콘 라이브러리 초기화
  library.add(fas);
} catch (error) {
  // 빌드 타임 에러를 위해 throw
  throw new Error(
    'FontAwesome adapter requires "@fortawesome/fontawesome-svg-core", "@fortawesome/free-solid-svg-icons", and "@fortawesome/react-fontawesome" packages. Please install them: pnpm add @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/react-fontawesome'
  );
}

/**
 * Font Awesome 아이콘 라이브러리 어댑터
 */
export class FontAwesomeAdapter implements IconAdapter {
  name = "fontawesome";

  private iconCache: Map<string, IconComponent> = new Map();
  private availableIconsCache: string[] | null = null;

  getIcon(iconName: string): IconComponent | undefined {
    // 캐시 확인
    if (this.iconCache.has(iconName)) {
      return this.iconCache.get(iconName);
    }

    // Font Awesome 아이콘 이름 형식: "home", "user", "search" 등
    // fas 객체에서 아이콘 찾기 (fas는 아이콘 정의 객체)
    if (!fas || !FontAwesomeIcon) {
      return undefined;
    }
    const iconDefinition = (fas as Record<string, any>)[iconName];

    if (iconDefinition) {
      // FontAwesomeIcon을 래핑하는 컴포넌트 생성
      // createElement를 사용하여 JSX 없이 컴포넌트 생성
      const IconComponent = (props: any) => {
        return createElement(FontAwesomeIcon, {
          icon: iconDefinition,
          ...props,
        });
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

    // fas 객체에서 모든 아이콘 이름 추출
    const icons: string[] = [];
    if (!fas) {
      return icons;
    }
    for (const key in fas) {
      if (Object.prototype.hasOwnProperty.call(fas, key)) {
        icons.push(key);
      }
    }

    this.availableIconsCache = icons;
    return icons;
  }
}

/**
 * Font Awesome 아이콘 이름 타입
 * 의존성이 설치되어 있을 때만 타입 생성
 */
let fontAwesomeIconNames: readonly string[] = [];
try {
  fontAwesomeIconNames =
    new FontAwesomeAdapter().getAvailableIcons() as readonly string[];
} catch {
  // 의존성이 없으면 빈 배열
  fontAwesomeIconNames = [];
}
export type FontAwesomeIconName = (typeof fontAwesomeIconNames)[number];
