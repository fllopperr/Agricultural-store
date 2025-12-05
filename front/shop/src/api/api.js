import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const productApi = createApi({
	reducerPath: 'productApi',
	tagTypes: ['order', 'discount'],
	baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3333/' }),
	endpoints: builder => ({
		getAllProducts: builder.query({
			query: () => 'products/all',
			transformResponse: data =>
				data.map(product => ({
					...product,
					image: `http://localhost:3333${product.image}`,
				})),
		}),
		getProductById: builder.query({
			query: id => `products/${id}`,
			transformResponse: data => {
				const product = Array.isArray(data) ? data[0] : data
				return {
					...product,
					image: `http://localhost:3333${product.image}`,
				}
			},
		}),
		getAllDiscountProducts: builder.query({
			query: () => 'products/sale',
			transformResponse: data =>
				data.map(product => ({
					...product,
					image: `http://localhost:3333${product.image}`,
				})),
		}),
		getAllCategories: builder.query({
			query: () => 'categories/all',
			transformResponse: data =>
				data.map(category => ({
					...category,
					image: `http://localhost:3333${category.image}`,
				})),
		}),
		getProductCategories: builder.query({
			query: id => `categories/${id}`,
			transformResponse: data => {
				const products = Array.isArray(data.data) ? data.data : [data.data]
				return products.map(product => ({
					...product,
					image: `http://localhost:3333${product.image}`,
					category: data.category,
				}))
			},
		}),
	}),
})

export const {
	useGetAllProductsQuery,
	useGetProductByIdQuery,
	useGetAllDiscountProductsQuery,
	useGetAllCategoriesQuery,
	useGetProductCategoriesQuery,
} = productApi
