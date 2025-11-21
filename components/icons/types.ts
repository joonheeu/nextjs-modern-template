import type {
  ComponentType,
  SVGProps,
  ForwardRefExoticComponent,
  RefAttributes,
} from "react";

/**
 * 아이콘 컴포넌트의 기본 타입
 * lucide-react의 ForwardRefExoticComponent도 포함
 * 더 유연한 타입으로 정의하여 다양한 아이콘 라이브러리 지원
 */
export type IconComponent =
  | ComponentType<SVGProps<SVGSVGElement>>
  | ForwardRefExoticComponent<
      SVGProps<SVGSVGElement> & RefAttributes<SVGSVGElement>
    >
  | ComponentType<any>;

/**
 * 아이콘 라이브러리 어댑터 인터페이스
 */
export interface IconAdapter {
  /**
   * 아이콘 라이브러리 이름
   */
  name: string;

  /**
   * 아이콘을 가져오는 함수
   * @param iconName - 아이콘 이름
   * @returns 아이콘 컴포넌트 또는 undefined
   */
  getIcon(iconName: string): IconComponent | undefined;

  /**
   * 사용 가능한 모든 아이콘 이름 목록
   */
  getAvailableIcons(): string[];
}
