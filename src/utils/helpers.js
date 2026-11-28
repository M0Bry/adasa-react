export function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function getCategoryBadge(category) {
  switch (category) {
    case 'إضاءة':
      return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    case 'بورتريه':
      return 'bg-purple-500/15 text-purple-400 border-purple-500/30'
    case 'مناظر طبيعية':
      return 'bg-sky-500/15 text-sky-400 border-sky-500/30'
    case 'معدات':
      return 'bg-amber-500/15 text-amber-400 border-amber-500/30'
    default:
      return 'bg-orange-500/15 text-orange-400 border-orange-500/30'
  }
}
