export async function createOrder(amountInUsd) {
  // Convert USD to INR for demo (static rate). In production fetch live FX.
  const usdToInr = 83; // approx
  const amountInInr = Math.round(Number(amountInUsd) * usdToInr);
  const amountInPaise = amountInInr * 100; // Razorpay expects amount in paise

  // Use backend base URL. Frontend runs on 5173; backend typically on 5000.
  // If window.__API_BASE__ is not set by the backend, default to localhost:5000.
  const base = (typeof window !== 'undefined' && window.__API_BASE__) || 'http://localhost:5000'
  const res = await fetch(`${base}/api/payments/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: amountInPaise, currency: 'INR', notes: { plan: 'pro' } })
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Failed to create order: ${res.status} ${text}`)
  }
  return res.json()
}

export function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => reject(new Error('Failed to load Razorpay'))
    document.body.appendChild(script)
  })
}

