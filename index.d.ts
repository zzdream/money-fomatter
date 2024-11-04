/**
 * 格式化金钱为千分位，支持保留两位小数
 * @param amount - 要格式化的金额
 * @param decimalCount - 小数位数，默认为 2
 * @returns 格式化后的金额字符串
 */
declare module 'money-formatter' {
    export default function formatMoney(amount: number, decimalCount?: number): string;
}