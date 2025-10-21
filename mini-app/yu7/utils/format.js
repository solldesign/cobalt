// Shared formatting utilities for price and numbers
// Usage examples:
//   formatPrice(159900) -> "￥159,900"
//   formatNumber(12345.678, { maximumFractionDigits: 1 }) -> "12,345.7"
//   formatNumber(12000, { compact: true }) -> "1.2万" (best-effort depending on runtime)

function coerceNumber(input) {
  if (typeof input === 'number' && isFinite(input)) return input;
  if (typeof input === 'string') {
    const cleaned = input.replace(/[￥¥,\s]/g, '');
    const n = Number(cleaned);
    if (!isNaN(n) && isFinite(n)) return n;
  }
  return NaN;
}

function formatPrice(value, currency = 'CNY', locale = 'zh-CN', options = {}) {
  const n = coerceNumber(value);
  if (!isFinite(n)) return '';
  try {
    const fmt = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      ...options
    });
    // Normalize Yen/CNY symbol to full-width variant used commonly in CN (￥)
    return String(fmt.format(n)).replace('¥', '￥');
  } catch (e) {
    // Fallback: thousands separator with prefix
    const withThousands = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `￥${withThousands}`;
  }
}

function formatNumber(value, options = {}) {
  const {
    locale = 'zh-CN',
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    compact = false
  } = options;

  const n = coerceNumber(value);
  if (!isFinite(n)) return '';
  try {
    const fmt = new Intl.NumberFormat(locale, {
      style: 'decimal',
      minimumFractionDigits,
      maximumFractionDigits,
      notation: compact ? 'compact' : 'standard'
    });
    return fmt.format(n);
  } catch (e) {
    // Basic fallback
    const fixed = n.toFixed(Math.min(Math.max(maximumFractionDigits, 0), 6));
    return fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
}

function toThousands(value) {
  const n = coerceNumber(value);
  if (!isFinite(n)) return '';
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

module.exports = {
  formatPrice,
  formatNumber,
  toThousands
};
