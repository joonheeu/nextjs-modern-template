import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Feedback 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Feedback } from "@/components/icons";
 * <Feedback.AlertCircle />
 * ```
 */
export const Feedback = createIconGroup([
  "AlertCircle",
  "Info",
  "CheckCircle",
  "XCircle",
  "AlertTriangle",
  "HelpCircle",
] as const);

