import { Currency } from '../types';
import { CURRENCY_RATES } from '../data/products';

export function formatPrice(pricePKR: number, currency: Currency = 'PKR'): string {
  const rateInfo = CURRENCY_RATES[currency] || CURRENCY_RATES.PKR;
  
  if (currency === 'PKR') {
    return `${rateInfo.symbol} ${pricePKR.toLocaleString('en-PK')}`;
  }

  const converted = pricePKR / rateInfo.rateToPKR;
  
  return `${rateInfo.symbol}${converted.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}
