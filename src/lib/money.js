import { USD_PER_INR_RATE } from '../data/portfolioData';

export const inrToUsd = (inr) => {
  const usd = inr / USD_PER_INR_RATE;
  const step = usd < 500 ? 10 : usd < 5000 ? 50 : 500;
  return Math.round(usd / step) * step;
};

const inrFormat = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const usdFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const formatINR = (inr) => inrFormat.format(inr);
export const formatUSD = (inr) => usdFormat.format(inrToUsd(inr));
export const formatMoney = (inr, currency) => (currency === 'USD' ? `~${formatUSD(inr)}` : formatINR(inr));
