/**
 * 숫자 포맷팅 (천 단위 구분)
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}
