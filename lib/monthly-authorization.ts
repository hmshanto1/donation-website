/*
 * Hides Stripe's payment-method reuse agreement ("By providing your card
 * information, you allow ... to charge your card for future payments") on
 * monthly Checkout Sessions, at the owner's request. Stripe then leaves the
 * recurring-payment disclosure to the site: the donation form keeps the
 * monthly frequency visible next to the amount ("Total per month", "/mo"),
 * and hosted Checkout prints the per-month price itself. Keep those labels
 * when changing the donation form.
 */
export const hiddenPaymentMethodReuseAgreement = {
  consent_collection: {
    payment_method_reuse_agreement: { position: "hidden" as const },
  },
};
