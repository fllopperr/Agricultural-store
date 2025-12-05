import { createSlice } from '@reduxjs/toolkit'

const initialState = []

export const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addToCart: (state, { payload: product }) => {
			const existed = state.find(item => item.id === product.id)

			if (existed) {
				existed.quantity += 1
			} else {
				state.push({ ...product, quantity: 1 })
			}
		},
		increase: (state, { payload: id }) => {
			const item = state.find(item => item.id === id)
			if (item) {
				item.quantity += 1
			}
		},
		decrease: (state, { payload: id }) => {
			const item = state.find(item => item.id === id)
			if (item) {
				item.quantity -= 1
				if (item.quantity <= 0) {
					return state.filter(item => item.id !== id)
				}
			}
		},
		removeFromCart: (state, { payload: id }) => {
			return state.filter(item => item.id !== id)
		},
		clearCart: () => {
			return []
		},
	},
})

export const { addToCart, increase, decrease, removeFromCart, clearCart } =
	cartSlice.actions
export default cartSlice.reducer
