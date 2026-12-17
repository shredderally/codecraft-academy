export async function paystackInit({email, amountMinor, currency, reference, callbackUrl}:{email:string; amountMinor:number; currency:string; reference:string; callbackUrl:string}){
  const res = await fetch('https://api.paystack.co/transaction/initialize',{
    method:'POST',
    headers:{ Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type':'application/json' },
    body: JSON.stringify({ email, amount: amountMinor, currency, reference, callback_url: callbackUrl })
  });
  const data = await res.json();
  if(!res.ok || !data.status) throw new Error(data.message || 'Paystack initialize failed');
  return data.data as { authorization_url:string; access_code:string; reference:string };
}
export async function paystackVerify(reference:string){
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,{
    headers:{ Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    cache:'no-store'
  });
  const data = await res.json();
  if(!res.ok) throw new Error(data.message || 'Verify failed');
  return data.data;
}
