import Stripe from 'stripe'
export default async function handler(req){
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
  const url = new URL(req.url)
  const form = await req.formData()
  const entity = form.get('entity')
  const state = form.get('state')
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      { price_data: { currency: 'usd', product_data: { name: `${entity} Formation (${state})` }, unit_amount: 10000 }, quantity: 1 }
    ],
    success_url: url.origin + '/?success=true',
    cancel_url: url.origin + '/pricing'
  })
  return new Response(JSON.stringify({id: session.id}), {status:200, headers:{'content-type':'application/json'}})
}