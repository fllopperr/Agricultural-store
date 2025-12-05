import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useGetAllProductsQuery } from '../../api/api'
import '../../assets/global.css'
import SortedBar from '../../components/ui/sortedBar/SortedBar'
import calculatePercent from '../../shared/calculatePercent'
import { useCart } from '../../shared/hooks/useCart'
import { selectFilteredProducts } from '../../store/sort/sort.selector'
import styles from './ProductsPage.module.css'

export default function ProductsPage() {
	const { cart, addToCart } = useCart()
	const { data: products = [], isProductsLoading } = useGetAllProductsQuery()
	const product = useSelector(state => selectFilteredProducts(state, products))

	if (isProductsLoading) return <div>Loading...</div>

	return (
		<>
			<h2 className={styles.productsPage__title}>All products</h2>
			<SortedBar />
			<ul className={styles.productsPage__list}>
				{product.map(product => {
					const cartItem = cart.find(item => item.id === product.id)
					const quantity = cartItem ? cartItem.quantity : 0

					return (
						<li key={product.id} className={styles.productsPage__list__item}>
							<Link to={`/product/${product.id}`}>
								<img src={product.image} alt={product.title} />
								<p>{product.title}</p>

								{product.discont_price ? (
									<>
										<span className={styles.price}>
											${product.discont_price}
										</span>
										<span className={styles.price__old}>${product.price}</span>
										<span className={styles.discountIcon}>
											-{calculatePercent(product.price, product.discont_price)}%
										</span>
									</>
								) : (
									<span className={styles.price}>${product.price}</span>
								)}
							</Link>

							<button
								className={styles.cart__btn}
								onClick={e => {
									e.stopPropagation()
									addToCart(product)
								}}
							>
								{quantity > 0 ? 'Already in cart' : 'Add to cart'}
							</button>
						</li>
					)
				})}
			</ul>
		</>
	)
}
