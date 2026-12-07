import { SITE_CONFIG } from '../data/siteConfig';

export function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function buildWhatsAppUrl(items, total, notes) {
  const lines = [
    `*NOVO PEDIDO — ${SITE_CONFIG.brandName}*`,
    '--------------------------------',
    ...items.map(
      (item) =>
        `• ${item.quantity}x ${item.name} (${formatBRL(item.price)} cada) = ${formatBRL(
          item.price * item.quantity
        )}`
    ),
    '--------------------------------',
  ];

  if (notes && notes.trim()) {
    lines.push(`*Observações:* ${notes.trim()}`);
    lines.push('--------------------------------');
  }

  lines.push(`*TOTAL DO PEDIDO: ${formatBRL(total)}*`);
  lines.push('');
  lines.push('_Pedido gerado pelo cardápio digital demonstrativo._');

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}
