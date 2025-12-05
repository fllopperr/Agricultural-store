import { configureStore } from '@reduxjs/toolkit'
import { productApi } from '../api/api'
import cartReducer from './cart/cart.slice'
import sortReducer from './sort/sort.slice'

export const store = configureStore({
	reducer: {
		cart: cartReducer,
		sort: sortReducer,

		[productApi.reducerPath]: productApi.reducer,
	},

	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(productApi.middleware),
})
