export const SUPPORTED = ['USD','GHS','GBP','CAD','NGN','EUR','KES','ZAR','INR','AUD'] as const;
export type CurrencyCode = typeof SUPPORTED[number];
export async function getRates(){
  try{
    const r = await fetch('https://open.er-api.com/v6/latest/USD', { next: { revalidate: 3600 } });
    const j = await r.json();
    return j.rates as Record<string, number>;
  }catch{ return { USD:1, GHS:15.5, GBP:0.79, CAD:1.36, NGN:1500, EUR:0.92, KES:129, ZAR:18.5, INR:83, AUD:1.52 }; }
}
export function convertUsd(amountUsd:number, currency:string, rates:Record<string,number>){
  const rate = rates[currency] || 1;
  return amountUsd * rate;
}
// Paystack expects smallest unit: GHS/NGN/USD etc = x100
export function toMinor(amount:number){ return Math.round(amount*100); }
