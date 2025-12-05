import { productApi } from './api'

export const orderApi = productApi.injectEndpoints({
	endpoints: builder => ({
		createDiscount: builder.mutation({
			query: discount => ({
				body: discount,
				url: '/sale/send ',
				method: 'POST',
			}),
		}),
	}),
})

export const { useCreateDiscountMutation } = orderApi
