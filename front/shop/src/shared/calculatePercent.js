export default function calculatePercent(price, discont_price) {
	const discount = ((price - discont_price) / discont_price) * 100
	return Math.round(discount)
}
