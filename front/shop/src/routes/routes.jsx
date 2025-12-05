import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Error from '../app/error'
import Layout from '../app/layout'
import Loading from '../app/loading'

const HomePage = lazy(() => import('../page/HomePage/HomePage'))
const CategoryPage = lazy(() => import('../page/CategoryPage/CategoryPage'))
const ProductsPage = lazy(() => import('../page/ProductsPage/ProductsPage'))
const DiscountedPage = lazy(() =>
	import('../page/DiscountedPage/DiscountedPage')
)
const ProductPage = lazy(() => import('../page/ProductPage/ProductPage'))
const CategoryProductsPage = lazy(() =>
	import('../page/CategoryProductsPage/CategoryProductsPage')
)
const CartPage = lazy(() => import('../page/CartPage/CartPage'))

export default function Router() {
	const router = createBrowserRouter([
		{
			path: '/',
			element: <Layout />,
			errorElement: <Error />,
			children: [
				{
					index: true,
					element: (
						<Suspense fallback={<Loading />}>
							<HomePage />
						</Suspense>
					),
				},
				{
					path: 'category',
					element: (
						<Suspense fallback={<Loading />}>
							<CategoryPage />
						</Suspense>
					),
				},
				{
					path: 'products',
					element: (
						<Suspense fallback={<Loading />}>
							<ProductsPage />
						</Suspense>
					),
				},
				{
					path: 'discount-products',
					element: (
						<Suspense fallback={<Loading />}>
							<DiscountedPage />
						</Suspense>
					),
				},
				{
					path: 'product/:id',
					element: (
						<Suspense fallback={<Loading />}>
							<ProductPage />
						</Suspense>
					),
				},
				{
					path: 'categories/:id',
					element: (
						<Suspense fallback={<Loading />}>
							<CategoryProductsPage />
						</Suspense>
					),
				},
				{
					path: 'cart',
					element: (
						<Suspense fallback={<Loading />}>
							<CartPage />
						</Suspense>
					),
				},
			],
		},
	])

	return <RouterProvider router={router} />
}
