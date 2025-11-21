import { createIconGroup } from "@/components/icons/create-icon-group";

/**
 * Files 아이콘 그룹
 *
 * 사용 예시:
 * ```tsx
 * import { Files } from "@/components/icons";
 * <Files.File />
 * ```
 */
export const Files = createIconGroup(["File", "Folder", "Image"] as const);

