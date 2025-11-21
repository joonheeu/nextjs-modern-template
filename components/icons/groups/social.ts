import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Social 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Social } from "@/components/icons";
 * <Social.MessageCircle />
 * ```
 */
export const Social = createIconGroup(["MessageCircle", "Send"] as const);

