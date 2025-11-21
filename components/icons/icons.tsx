/**
 * Icons 컴포넌트 및 유틸리티 함수
 * 확장 가능한 아이콘 시스템으로 여러 아이콘 라이브러리를 지원합니다.
 *
 * 사용 예시:
 * - 그룹 import: import { Actions } from "@/components/icons" → <Actions.Search />
 * - 레지스트리에서 직접: import { iconRegistry } from "@/components/icons" → iconRegistry.getIcon("Home")
 */

"use client";

import { iconRegistry, type IconName } from "@/components/icons/icon-registry";
import type { IconComponent } from "@/components/icons/types";

/**
 * 컴포넌트 형태로 사용할 수 있는 아이콘들 (Proxy 기반)
 * <Icons.Home /> 형태로 사용
 *
 * 주의: Group을 사용하는 것을 권장합니다.
 */
export const Icons = new Proxy({} as Record<string, IconComponent>, {
  get(target, prop: string) {
    // 캐시 확인
    if (target[prop]) {
      return target[prop];
    }

    // 레지스트리에서 아이콘 가져오기
    const Icon = iconRegistry.getIcon(prop);
    if (Icon) {
      target[prop] = Icon;
      return Icon;
    }

    // 아이콘을 찾을 수 없는 경우 경고 (클라이언트에서만)
    if (typeof window !== "undefined") {
      const availableNames = iconRegistry.getAllIconNames();
      console.warn(
        `Icon "${prop}" not found. Available icons: ${availableNames.slice(0, 20).join(", ")}...`
      );
    }
    return undefined;
  },
});

/**
 * 컴포넌트를 변수 형태로 변환하는 헬퍼 함수
 *
 * 사용 예시:
 * ```tsx
 * const HomeIcon = toIconVariable("Home");
 * {HomeIcon && <HomeIcon className="w-4 h-4" />}
 * ```
 *
 * @param iconName - 아이콘 이름 (IconName 타입)
 * @returns 아이콘 컴포넌트 또는 undefined
 */
export function toIconVariable(iconName: IconName): IconComponent | undefined {
  return iconRegistry.getIcon(iconName);
}

/**
 * 아이콘 타입
 */
export type { IconName } from "@/components/icons/icon-registry";
