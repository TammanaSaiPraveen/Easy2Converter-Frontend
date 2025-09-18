import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { createOrder, loadRazorpay } from '../services/paymentService'

export default function Payment(){
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState(null)
  const [message, setMessage] = useState('Preparing checkout...')

  const params = useMemo(() => new URLSearchParams(location.search), [location.search])
  const usd = Number(params.get('usd') || '9')

  useEffect(() => {
    (async () => {
      try {
        setMessage('Loading payment gateway...')
        await loadRazorpay()
        setMessage('Creating order...')
        const { order, keyId } = await createOrder(usd)
        const options = {
          key: keyId,
          amount: order.amount,
          currency: order.currency,
          name: 'Easy2Convert Pro',
          description: 'Pro Plan - Monthly',
          order_id: order.id,
          handler: function (response) {
            alert('Payment successful: ' + response.razorpay_payment_id)
            navigate('/pricing')
          },
          prefill: { name: 'User', email: 'user@example.com', contact: '9999999999' },
          notes: { plan: 'pro', amount_usd: String(usd) },
          theme: { color: '#2563eb' }
        }
        const rz = new window.Razorpay(options)
        rz.on('payment.failed', function (resp) {
          alert('Payment failed: ' + resp.error.description)
          navigate('/pricing')
        })
        rz.open()
        setMessage('Opening checkout...')
      } catch (err) {
        console.error(err)
        const msg = err?.message || 'Failed to start payment'
        setError(msg)
        if (msg.includes('Razorpay keys not configured')) {
          const fallback = 'https://razorpay.me/@tammanasaipraveen'
          try { window.open(fallback, '_blank', 'noopener,noreferrer') } catch {}
        }
      }
    })()
  }, [usd, navigate])

  return (
    <div className="min-h-[60vh] grid place-items-center p-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm text-center max-w-md w-full">
        <h1 className="text-xl font-semibold text-slate-900">Processing Payment</h1>
        <p className="mt-2 text-sm text-slate-600">{message}</p>
        {error && (
          <div className="mt-4 text-sm text-red-600">{error}</div>
        )}
      </div>
    </div>
  )
}


