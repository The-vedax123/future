export function formatKwacha(amount) {
  const num = Number(amount) || 0;
  return `K${num.toLocaleString('en-ZM', { maximumFractionDigits: 0 })}`;
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-ZM', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
