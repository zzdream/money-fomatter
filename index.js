/**
 * 格式化金钱为千分位，支持保留两位小数
 * @param {number} amount - 要格式化的金额
 * @param {number|string} decimalCount - 小数位数，默认为 2
 * @returns {string} 格式化后的金额字符串
 */
const formatMoney = (amount, decimalCount = 2) => {
    // 确保输入为数字
    if (isNaN(amount)) {
      console.error('Invalid input: amount must be a number.');
      return;
    }
     // 确保 decimalCount 是数字或数字字符串
     if (typeof decimalCount !== 'number' && typeof decimalCount !== 'string') {
        console.error('Invalid input: decimalCount must be a number or a numeric string.');
        return;
    }
    // 将 decimalCount 转换为数字
    decimalCount = Number(decimalCount);
    // 确保 decimalCount 是有效的数字
    if (isNaN(decimalCount) || decimalCount < 0) {
        console.error('Invalid input: decimalCount must be a non-negative number.');
        return;
    }
    // 将金额转换为字符串并处理小数
    const number = parseFloat(amount).toFixed(decimalCount);
    const [integerPart, decimalPart] = number.split('.');
    // 使用正则表达式为整数部分添加千分位
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    // 组合整数部分和小数部分
    return decimalCount ? `${formattedIntegerPart}.${decimalPart}` : formattedIntegerPart;
}

// 导出格式化函数
export default formatMoney;