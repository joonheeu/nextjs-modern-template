/**
 * Template Component
 *
 * template.tsx는 layout.tsx와 유사하지만, 네비게이션 시 상태를 유지하지 않습니다.
 * 각 네비게이션마다 새로운 인스턴스가 생성되며, DOM 요소가 재생성됩니다.
 *
 * 사용 사례:
 * - 애니메이션이 필요한 레이아웃
 * - 상태를 초기화해야 하는 경우
 * - 진입/진출 애니메이션
 *
 * 참고: 대부분의 경우 layout.tsx를 사용하는 것이 좋습니다.
 */

export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
