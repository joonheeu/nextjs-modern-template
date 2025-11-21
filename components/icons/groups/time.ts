import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Time 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Time } from "@/components/icons";
 * <Time.Calendar />
 * ```
 */
export const Time = createIconGroup(["Calendar", "Clock"] as const);

