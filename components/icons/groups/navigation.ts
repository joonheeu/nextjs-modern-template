import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Navigation 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Navigation } from "@/components/icons";
 * <Navigation.Home />
 * ```
 */
export const Navigation = createIconGroup([
  "Home",
  "Menu",
  "X",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "ChevronLeft",
  "ChevronRight",
  "ChevronUp",
  "ChevronDown",
] as const);

