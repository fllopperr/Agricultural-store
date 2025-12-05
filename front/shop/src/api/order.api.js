import { productApi } from './api'

export const orderApi = productApi.injectEndpoints({
	endpoints: builder => ({
		createOrder: builder.mutation({
			query: order => ({
				body: order,
				url: '/order/send',
				method: 'POST',
			}),
		}),
	}),
})

export const { useCreateOrderMutation } = orderApi
