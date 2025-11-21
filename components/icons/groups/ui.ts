import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * UI 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { UI } from "@/components/icons";
 * <UI.Settings />
 * ```
 */
export const UI = createIconGroup([
  "Settings",
  "Bell",
  "Mail",
  "Heart",
  "Star",
  "MoreVertical",
  "MoreHorizontal",
  "Filter",
  "SortAsc",
  "SortDesc",
] as const);

