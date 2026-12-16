export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`

const nf = new Intl.NumberFormat('en-US')

export const formatNumber = (n) => nf.format(n)

export const formatPrice = (price, purpose = 'sale') =>
  purpose === 'rent' ? `${nf.format(price)} ج.م / شهر` : `${nf.format(price)} ج.م`

export const formatShortPrice = (price, purpose = 'sale') => {
  if (purpose === 'rent') return `${nf.format(price)} / شهر`
  if (price >= 1000000) return `${(price / 1000000).toLocaleString('en-US', { maximumFractionDigits: 2 })} مليون`
  return nf.format(price)
}
