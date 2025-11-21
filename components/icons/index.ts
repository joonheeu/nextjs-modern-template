/**
 * 아이콘 시스템 통합 export
 *
 * 사용 방법:
 * 1. 그룹 import: import { Actions } from "@/components/icons" → <Actions.Search />
 * 2. 레지스트리 직접 사용: import { iconRegistry } from "@/components/icons" → iconRegistry.getIcon("Home")
 * 3. Icons 객체: import { Icons } from "@/components/icons" → <Icons.Home /> (권장하지 않음)
 */

// Icons 객체 (Proxy 기반, Group 사용 권장)
export { Icons } from "@/components/icons/icons";

// 아이콘 그룹 exports
export {
  Actions,
  Navigation,
  UserGroup,
  Feedback,
  Status,
  Files,
  Time,
  Links,
  Social,
  UI,
  LayoutGroup,
} from "@/components/icons/groups";

// 유틸리티 함수
export { toIconVariable } from "@/components/icons/icons";
export { createIconGroup } from "@/components/icons/create-icon-group";

// IconRegistry export
export { iconRegistry } from "@/components/icons/icon-registry";

// 타입 exports
export type { IconName } from "@/components/icons/icon-registry";
export type { IconAdapter, IconComponent } from "@/components/icons/types";
