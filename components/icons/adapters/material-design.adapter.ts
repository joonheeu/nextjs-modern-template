import type { IconAdapter, IconComponent } from "@/components/icons/types";

// Dependency 체크: Material Design Icons와 Emotion 패키지들이 설치되어 있는지 확인
let MaterialIcons: Record<string, IconComponent> | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@emotion/react");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@emotion/styled");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  MaterialIcons = require("@mui/icons-material") as Record<
    string,
    IconComponent
  >;
} catch (error) {
  // 빌드 타임 에러를 위해 throw
  throw new Error(
    'MaterialDesign adapter requires "@mui/icons-material", "@emotion/react", and "@emotion/styled" packages. Please install them: pnpm add @mui/icons-material @emotion/react @emotion/styled'
  );
}

/**
 * Material Design Icons 어댑터
 */
export class MaterialDesignAdapter implements IconAdapter {
  name = "material-design";

  private iconCache: Map<string, IconComponent> = new Map();
  private availableIconsCache: string[] | null = null;

  getIcon(iconName: string): IconComponent | undefined {
    // 캐시 확인
    if (this.iconCache.has(iconName)) {
      return this.iconCache.get(iconName);
    }

    // Material Icons에서 아이콘 찾기
    const Icon = (MaterialIcons as Record<string, IconComponent | undefined>)[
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
    const materialIcons = MaterialIcons!;

    for (const key of Object.keys(materialIcons)) {
      const value = materialIcons[key];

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
        !key.includes("Outlined") &&
        !key.includes("Rounded") &&
        !key.includes("Sharp") &&
        !key.includes("TwoTone")
      ) {
        icons.push(key);
      }
    }

    this.availableIconsCache = icons;
    return icons;
  }
}

/**
 * Material Design 아이콘 이름 타입
 * 의존성이 설치되어 있을 때만 타입 생성
 */
let materialDesignIconNames: readonly string[] = [];
try {
  materialDesignIconNames =
    new MaterialDesignAdapter().getAvailableIcons() as readonly string[];
} catch {
  // 의존성이 없으면 빈 배열
  materialDesignIconNames = [];
}
export type MaterialDesignIconName = (typeof materialDesignIconNames)[number];
