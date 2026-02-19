export const IPHONE_SERIES = ['17', '16', '15', '14', '13', '12', '11'];

export const ALL_MODELS = (() => {
  const models: string[] = [];
  IPHONE_SERIES.forEach((num) => {
    const n = parseInt(num);
    models.push(`iPhone ${num}`, `iPhone ${num} Pro`, `iPhone ${num} Pro Max`);
    if (n >= 14) models.push(`iPhone ${num} Plus`);
    if (n === 12 || n === 13) models.push(`iPhone ${num} mini`);
  });
  return models;
})();

export const STATUS_OPTIONS = [
  { id: 'none', label: 'Standard', color: 'bg-zinc-800' },
  { id: 'hit', label: 'HOT', color: 'bg-orange-600' },
  { id: 'top', label: 'BEST', color: 'bg-blue-600' },
  { id: 'new', label: 'NEW', color: 'bg-green-600' },
  { id: 'sale', label: 'SALE', color: 'bg-red-600' },
];

export const ORDER_STATUSES = [
  { id: 'processing', label: 'Processing', color: 'text-orange-500' },
  { id: 'shipped', label: 'Shipped', color: 'text-blue-500' },
  { id: 'delivered', label: 'Delivered', color: 'text-green-500' },
];
