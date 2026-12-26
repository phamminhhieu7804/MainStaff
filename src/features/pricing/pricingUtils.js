const PREFERRED_ORDER = [
  'Pro',
  'Check in',
  'Check in plus',
  'Check in pro',
  'Menu',
  'Menu plus',
];

/**
 * Groups live API packages by their actual `type` field and sorts them cleanly.
 */
export function groupAndSortPackages(packages) {
  const grouped = packages.reduce((acc, pkg) => {
    const type = (pkg.type || 'Khác').trim();
    if (!acc[type]) acc[type] = [];
    acc[type].push(pkg);
    return acc;
  }, {});

  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => (a.durationMonths || a.durationValue || 0) - (b.durationMonths || b.durationValue || 0));
  });

  const sortedTypes = Object.keys(grouped).sort((a, b) => {
    const ia = PREFERRED_ORDER.findIndex((p) => p.toLowerCase() === a.toLowerCase());
    const ib = PREFERRED_ORDER.findIndex((p) => p.toLowerCase() === b.toLowerCase());
    if (ia === -1 && ib === -1) return a.localeCompare(b, 'vi');
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  return { grouped, sortedTypes };
}

/**
 * Computes discounted final price and display label without mislabeling unpriced tiers.
 */
export function formatPackagePrice(pkg) {
  const rawPrice = Number(pkg.price || 0);
  const discount = Number(pkg.discount || 0);
  const finalPrice = discount > 0 ? Math.round(rawPrice - (rawPrice * discount) / 100) : rawPrice;

  if (finalPrice <= 0) {
    return { isUnpriced: true, label: 'Liên hệ / Thử nghiệm', original: null, discount: 0 };
  }

  return {
    isUnpriced: false,
    label: `${finalPrice.toLocaleString('vi-VN')}đ`,
    original: discount > 0 ? `${rawPrice.toLocaleString('vi-VN')}đ` : null,
    discount,
  };
}

/**
 * Formats package duration label accurately from live API fields.
 */
export function formatDurationLabel(pkg) {
  if (pkg.durationMonths) return `${pkg.durationMonths} tháng`;
  if (pkg.durationValue) {
    return `${pkg.durationValue} ${pkg.durationUnit === 'hours' ? 'giờ' : 'ngày'}`;
  }
  return pkg.name || 'Theo kỳ';
}
