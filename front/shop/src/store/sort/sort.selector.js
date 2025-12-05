import { createSelector } from '@reduxjs/toolkit'

export const selectFilteredProducts = createSelector(
	[(state, productsArray) => productsArray, state => state.sort ?? {}],
	(productsArray, filters) => {
		let result = [...productsArray]

		result = result.filter(p => {
			const actual = p.discont_price ?? p.price
			return (
				actual >= (filters.priceFrom ?? 0) &&
				actual <= (filters.priceTo ?? Infinity)
			)
		})

		if (filters.onlyDiscounted) {
			result = result.filter(p => p.discont_price)
		}

		switch (filters.sortOption) {
			case 'price-asc':
				result.sort(
					(a, b) => (a.discont_price ?? a.price) - (b.discont_price ?? b.price)
				)
				break
			case 'price-desc':
				result.sort(
					(a, b) => (b.discont_price ?? b.price) - (a.discont_price ?? a.price)
				)
				break
			case 'discount-desc':
				result.sort((a, b) => {
					const discA = (a.price - (a.discont_price ?? a.price)) / a.price
					const discB = (b.price - (b.discont_price ?? b.price)) / b.price
					return discB - discA
				})
				break
			default:
				break
		}

		return result
	}
)
