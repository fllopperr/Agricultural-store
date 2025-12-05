import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { useGetProductCategoriesQuery } from '../../api/api'
import SortedBar from '../../components/ui/sortedBar/SortedBar'
import calculatePercent from '../../shared/calculatePercent'
import { useCart } from '../../shared/hooks/useCart'
import { selectFilteredProducts } from '../../store/sort/sort.selector'
import styles from '../ProductsPage/ProductsPage.module.css'

export default function CategoryProductsPage() {
	const { id } = useParams()
	const { cart, addToCart } = useCart()
	const { data: products = [], isCategoryById } =
		useGetProductCategoriesQuery(id)
	const categoryById = useSelector(state =>
		selectFilteredProducts(state, products)
	)

	if (isCategoryById) return <div>Loading...</div>

	return (
		<>
			<h2 className={styles.productsPage__title}>
				{categoryById[0]?.category.title}
			</h2>
			<SortedBar />
			<ul className={styles.productsPage__list}>
				{categoryById.map(product => {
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
										<span className='discountIcon'>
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
