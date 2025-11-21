import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Actions 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Actions } from "@/components/icons";
 * <Actions.Search />
 * ```
 */
export const Actions = createIconGroup([
  "Search",
  "Plus",
  "Minus",
  "Check",
  "Edit",
  "Trash",
  "Share",
  "Download",
  "Upload",
  "Copy2342",
] as const);
