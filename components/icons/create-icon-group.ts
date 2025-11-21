import type { IconComponent } from "@/components/icons/types";
import {
  iconRegistry,
  type IconName,
  type AvailableIconName,
  type StrictIconName,
  ALL_ICON_NAMES,
} from "@/components/icons/icon-registry";

/**
 * 실제 사용 가능한 아이콘 이름들을 타입으로 추출
 * 런타임에 수집된 아이콘 이름을 기반으로 타입 생성
 * 이 타입은 자동완성을 위해 사용됩니다.
 */
type AllIconNames = (typeof ALL_ICON_NAMES)[number];

/**
 * 배열의 각 요소가 유효한 아이콘 이름인지 체크하는 유틸리티 타입
 * 존재하지 않는 아이콘 이름이 있으면 never를 반환하여 타입 에러를 발생시킵니다.
 *
 * 주의: AvailableIconName과 AllIconNames는 런타임에 수집된 값이므로
 * 타입 추론이 완벽하지 않을 수 있습니다. StrictIconName을 우선 사용합니다.
 */
type ValidateIconNames<T extends readonly string[]> = {
  [K in keyof T]: T[K] extends StrictIconName
    ? T[K]
    : T[K] extends AvailableIconName
      ? T[K]
      : T[K] extends AllIconNames
        ? T[K]
        : never;
};

/**
 * 아이콘 그룹 생성 헬퍼 함수
 *
 * @param iconNames - 그룹에 포함할 아이콘 이름 목록 (타입 안전)
 * @returns 아이콘 그룹 객체
 *
 * 사용 예시:
 * ```ts
 * export const MyGroup = createIconGroup(["Home", "Search", "lucide:Settings"] as const);
 * ```
 *
 * 타입 안전성:
 * - `as const`를 사용하면 리터럴 타입이 유지되어 타입 체크가 엄격해집니다.
 * - 존재하지 않는 아이콘 이름을 입력하면 타입 에러가 발생합니다.
 * - `ValidateIconNames` 유틸리티 타입을 사용하여 각 아이콘 이름을 검증합니다.
 * - 배열에 `never` 타입이 포함되면 타입 에러가 발생합니다.
 *
 * 자동완성:
 * - TypeScript는 `AllIconNames` 타입을 기반으로 자동완성을 제공합니다.
 * - `ALL_ICON_NAMES` 배열의 실제 값들을 기반으로 자동완성이 제공됩니다.
 */
/**
 * 배열에 never가 포함되어 있는지 체크하는 유틸리티 타입
 */
type HasNever<T extends readonly unknown[]> = never extends T[number]
  ? true
  : false;

export function createIconGroup<T extends readonly string[]>(
  iconNames: HasNever<ValidateIconNames<T>> extends true
    ? never
    : T & ValidateIconNames<T>
): Record<T[number], IconComponent> {
  const group: Record<string, IconComponent> = {};

  for (const iconName of iconNames) {
    const icon = iconRegistry.getIcon(iconName);
    if (icon) {
      group[iconName] = icon;
    }
  }

  return new Proxy(group, {
    get(target, prop: string) {
      // 캐시된 아이콘 반환
      if (target[prop]) {
        return target[prop];
      }

      // 레지스트리에서 직접 가져오기
      const icon = iconRegistry.getIcon(prop);
      if (icon) {
        target[prop] = icon;
        return icon;
      }

      return undefined;
    },
    has(target, prop: string) {
      return (iconNames as readonly string[]).includes(prop);
    },
    ownKeys() {
      return Array.from(iconNames) as string[];
    },
    getOwnPropertyDescriptor() {
      return {
        enumerable: true,
        configurable: true,
      };
    },
  }) as Record<T[number], IconComponent>;
}
