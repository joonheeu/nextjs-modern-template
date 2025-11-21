import type { IconAdapter, IconComponent } from "@/components/icons/types";
import {
  LucideAdapter,
  type LucideIconName,
} from "@/components/icons/adapters/lucide.adapter";
import {
  HeroiconsAdapter,
  type HeroiconsIconName,
} from "@/components/icons/adapters/heroicons.adapter";
// 다른 어댑터 타입들도 import (의존성이 없어도 타입은 존재)
import type { FontAwesomeIconName } from "@/components/icons/adapters/fontawesome.adapter";
import type { MaterialDesignIconName } from "@/components/icons/adapters/material-design.adapter";
import type { IoniconsIconName } from "@/components/icons/adapters/ionicons.adapter";
import type { BootstrapIconsIconName } from "@/components/icons/adapters/bootstrap-icons.adapter";
import type { AntDesignIconName } from "@/components/icons/adapters/ant-design.adapter";

/**
 * 어댑터 타입 매핑
 * 각 어댑터의 이름과 아이콘 이름 타입을 매핑합니다.
 *
 * 새로운 어댑터를 추가할 때는 이 맵에만 추가하면 됩니다.
 * IconName 타입이 자동으로 업데이트됩니다.
 */
type AdapterIconNameMap = {
  lucide: LucideIconName;
  heroicons: HeroiconsIconName;
  fontawesome: FontAwesomeIconName;
  "material-design": MaterialDesignIconName;
  ionicons: IoniconsIconName;
  "bootstrap-icons": BootstrapIconsIconName;
  "ant-design": AntDesignIconName;
};

/**
 * 어댑터 이름 타입
 */
type AdapterName = keyof AdapterIconNameMap;

/**
 * 각 어댑터의 모든 아이콘 이름을 prefix 형식으로 변환하는 유틸리티 타입
 */
type PrefixedIconNames<TAdapterName extends AdapterName> =
  `${TAdapterName}:${AdapterIconNameMap[TAdapterName]}`;

/**
 * 모든 어댑터의 아이콘 이름을 합친 타입
 * 중복된 아이콘 이름은 "library:iconName" 형식으로 prefix를 추가합니다.
 *
 * 이 타입은 자동으로 계산되므로, 새로운 어댑터를 추가할 때는:
 * 1. 어댑터 파일에서 IconName 타입을 export
 * 2. 위의 AdapterIconNameMap에 추가
 * 3. IconName 타입이 자동으로 업데이트됩니다.
 */
export type IconName =
  // 각 어댑터의 기본 아이콘 이름
  | AdapterIconNameMap[AdapterName]
  // 각 어댑터의 prefix 형식 아이콘 이름
  | PrefixedIconNames<AdapterName>
  // 타입 안전성을 위해 string도 허용 (런타임에 검증)
  | string;

/**
 * IconName에서 string을 제외한 타입
 * createIconGroup 등에서 타입 안전성을 보장하기 위해 사용됩니다.
 */
export type StrictIconName =
  | AdapterIconNameMap[AdapterName]
  | PrefixedIconNames<AdapterName>;

/**
 * 아이콘 레지스트리
 * 아이콘 라이브러리 어댑터를 관리하고 아이콘을 제공합니다.
 */
class IconRegistry {
  adapters: Map<string, IconAdapter> = new Map();
  private defaultLibrary: string = "lucide";
  private _allIconNames: Set<string> | null = null;

  /**
   * 레지스트리 초기화
   */
  constructor() {
    this.registerAdapter(new LucideAdapter());
    this.registerAdapter(new HeroiconsAdapter());
  }

  /**
   * 아이콘 라이브러리 어댑터 등록
   */
  registerAdapter(adapter: IconAdapter): void {
    this.adapters.set(adapter.name, adapter);
    // 어댑터가 추가되면 캐시 무효화
    this._allIconNames = null;
  }

  /**
   * 기본 라이브러리 설정
   */
  setDefaultLibrary(library: string): void {
    this.defaultLibrary = library;
  }

  /**
   * 모든 등록된 아이콘 이름 가져오기 (중복 처리 포함)
   */
  getAllIconNames(): string[] {
    if (!this._allIconNames) {
      const iconNames = new Set<string>();
      const nameCount = new Map<string, number>();
      const nameToLibraries = new Map<string, Set<string>>();

      // 모든 어댑터에서 아이콘 이름 수집
      for (const adapter of this.adapters.values()) {
        const availableIcons = adapter.getAvailableIcons();
        for (const iconName of availableIcons) {
          iconNames.add(iconName);
          nameCount.set(iconName, (nameCount.get(iconName) || 0) + 1);

          if (!nameToLibraries.has(iconName)) {
            nameToLibraries.set(iconName, new Set());
          }
          nameToLibraries.get(iconName)!.add(adapter.name);
        }
      }

      // 중복된 아이콘 이름에 prefix 추가
      for (const iconName of iconNames) {
        const count = nameCount.get(iconName) || 0;
        const libraries = nameToLibraries.get(iconName) || new Set();

        if (count > 1) {
          // 중복이 있으면 모든 라이브러리에 prefix 추가
          for (const library of libraries) {
            const prefixedName = `${library}:${iconName}`;
            iconNames.add(prefixedName);
          }
        }
      }

      this._allIconNames = iconNames;
    }
    return Array.from(this._allIconNames);
  }

  /**
   * 아이콘 이름으로 아이콘 가져오기
   * "library:iconName" 형식 또는 "iconName" 형식 지원
   */
  getIcon(iconName: string): IconComponent | undefined {
    // "library:iconName" 형식 처리
    if (iconName.includes(":")) {
      const [library, name] = iconName.split(":", 2);
      const adapter = this.adapters.get(library);
      if (!adapter) {
        if (typeof window !== "undefined") {
          console.warn(`Icon adapter "${library}" not found`);
        }
        return undefined;
      }
      return adapter.getIcon(name);
    }

    // 기본 라이브러리에서 먼저 찾기
    const defaultAdapter = this.adapters.get(this.defaultLibrary);
    if (defaultAdapter) {
      const icon = defaultAdapter.getIcon(iconName);
      if (icon) {
        return icon;
      }
    }

    // 다른 어댑터에서 찾기
    for (const adapter of this.adapters.values()) {
      if (adapter.name === this.defaultLibrary) continue;
      const icon = adapter.getIcon(iconName);
      if (icon) {
        return icon;
      }
    }

    if (typeof window !== "undefined") {
      console.warn(`Icon "${iconName}" not found in any adapter`);
    }
    return undefined;
  }

  /**
   * 라이브러리와 아이콘 이름으로 직접 가져오기
   */
  getIconByLibrary(
    library: string,
    iconName: string
  ): IconComponent | undefined {
    const adapter = this.adapters.get(library);
    if (!adapter) {
      console.warn(`Icon adapter "${library}" not found`);
      return undefined;
    }

    return adapter.getIcon(iconName);
  }

  /**
   * 어댑터 가져오기
   */
  getAdapter(library: string): IconAdapter | undefined {
    return this.adapters.get(library);
  }

  /**
   * 모든 등록된 어댑터 이름 가져오기
   */
  getAdapterNames(): string[] {
    return Array.from(this.adapters.keys());
  }
}

// 싱글톤 인스턴스
export const iconRegistry = new IconRegistry();

/**
 * 실제 사용 가능한 아이콘 이름들을 런타임에 수집
 * 이 값은 타입 추론에 사용됩니다.
 */
export const ALL_ICON_NAMES =
  iconRegistry.getAllIconNames() as readonly string[];

/**
 * 실제 사용 가능한 아이콘 이름 타입
 * 자동완성을 위해 사용됩니다.
 */
export type AvailableIconName = (typeof ALL_ICON_NAMES)[number];
