export function paypalMeCheckout(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.origin !== "https://paypal.me" && url.origin !== "https://www.paypal.me") return null;
    if (url.username || url.password || url.search || url.hash) return null;
    return /^\/[a-z0-9]+\/?$/i.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}

if (typeof document !== "undefined") {
  const value = document.querySelector('meta[name="smaruni-paypal-me"]')?.content;
  const checkout = paypalMeCheckout(value);
  if (checkout) {
    document.querySelector("#coffee-checkout").href = checkout;
    document.querySelector("#coffee-support").hidden = false;
  }
}
