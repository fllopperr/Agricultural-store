import { createSlice } from '@reduxjs/toolkit'

export const filtersSlice = createSlice({
	name: 'cart',
	initialState: {
		priceFrom: 0,
		priceTo: Infinity,
		onlyDiscounted: false,
		sortOption: '',
	},
	reducers: {
		setFilters(state, action) {
			return { ...state, ...action.payload }
		},
	},
})

export const { setFilters } = filtersSlice.actions
export default filtersSlice.reducer
