import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * UserGroup 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { UserGroup } from "@/components/icons";
 * <UserGroup.User />
 * ```
 */
export const UserGroup = createIconGroup([
  "User",
  "UserPlus",
  "Users",
  "LogIn",
  "LogOut",
] as const);

