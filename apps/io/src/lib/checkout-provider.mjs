// The official embedded Checkout UI owns card/payment fields. Only the frozen
// session's client secret reaches Stripe; it is never persisted by this app.
export async function stripeCheckoutAdapter() {
  const { loadStripe } = await import('@stripe/stripe-js');
  return {
    async mount({ publishableKey, clientSecret, element }) {
      const stripe = await loadStripe(publishableKey);
      if (!stripe) throw new Error('payment_form_unavailable');
      const checkout = await stripe.initEmbeddedCheckout({ fetchClientSecret: () => Promise.resolve(clientSecret) });
      checkout.mount(element);
      return { destroy: () => checkout.destroy() };
    },
  };
}
