import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Status 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Status } from "@/components/icons";
 * <Status.Eye />
 * ```
 */
export const Status = createIconGroup([
  "Eye",
  "EyeOff",
  "Lock",
  "Unlock",
  "Loader2",
  "RefreshCw",
] as const);

