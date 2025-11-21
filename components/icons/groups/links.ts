import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Links 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Links } from "@/components/icons";
 * <Links.Link />
 * ```
 */
export const Links = createIconGroup([
  "Link",
  "ExternalLink",
  "Globe",
  "Phone",
] as const);
