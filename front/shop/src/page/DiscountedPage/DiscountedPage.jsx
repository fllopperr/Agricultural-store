import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useGetAllDiscountProductsQuery } from '../../api/api'
import '../../assets/global.css'
import SortedBar from '../../components/ui/sortedBar/SortedBar'
import calculatePercent from '../../shared/calculatePercent'
import { useCart } from '../../shared/hooks/useCart'
import { selectFilteredProducts } from '../../store/sort/sort.selector'
import styles from './DiscountedPage.module.css'

export default function DiscountedPage() {
	const { cart, addToCart } = useCart()
	const { data: products = [], isDiscountProductsLoading } =
		useGetAllDiscountProductsQuery()
	const discountProducts = useSelector(state =>
		selectFilteredProducts(state, products)
	)

	if (isDiscountProductsLoading) return <div>Loading...</div>

	return (
		<>
			<h2 className={styles.discount__title}>Discounted items</h2>
			<SortedBar />
			<ul className={styles.discount__list}>
				{discountProducts.map(discountProduct => {
					const cartItem = cart.find(item => item.id === discountProduct.id)
					const quantity = cartItem ? cartItem.quantity : 0

					return (
						<li key={discountProduct.id} className={styles.discount__item}>
							<Link to={`/product/${discountProduct.id}`}>
								<img src={discountProduct.image} alt={discountProduct.title} />
								<p>{discountProduct.title}</p>
								<span className={styles.price}>
									${discountProduct.discont_price}
								</span>
								<span className={styles.price__old}>
									${discountProduct.price}
								</span>
								<span className='discountIcon'>
									-
									{calculatePercent(
										discountProduct.price,
										discountProduct.discont_price
									)}
									%
								</span>
							</Link>
							<button
								className={styles.cart__btn}
								onClick={e => {
									e.stopPropagation()
									addToCart(discountProduct)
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
