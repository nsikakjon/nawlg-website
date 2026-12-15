const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Escapes text and wraps naira figures (₦90M, ₦3.5M, ₦150,000,000) in <span class="amt"> so they show in red. */
export const money = (text: string) => esc(text).replace(/₦[\d.,]+\s?(?:M|m|k|K|million|Million)?/g, (m) => `<span class="amt">${m}</span>`);
