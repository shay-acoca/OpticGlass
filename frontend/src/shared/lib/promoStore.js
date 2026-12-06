// The promo code chosen in the cart, kept for the checkout of this tab.
const KEY = 'og_promo';

export const readPromo = () => {
  try {
    return sessionStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
};

export const savePromo = (code) => {
  try {
    if (code) sessionStorage.setItem(KEY, String(code).trim().toUpperCase());
    else sessionStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: the code simply is not carried over */
  }
};
