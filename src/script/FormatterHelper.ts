export default class FormatterHelper {
  static formatMoney(value: number): string {
    const roundedValue = Math.abs(value).toFixed(2)
    const withComma = roundedValue.replace('.', ',')
    
    return `R$ ${withComma}`
  }

  static formatPercentage(value: number): string {
    const roundedValue = (value * 100).toFixed(1)
    const withComma = roundedValue.replace('.', ',')
    
    return `${withComma}%`
  }
}