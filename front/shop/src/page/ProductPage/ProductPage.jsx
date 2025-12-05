import { useParams } from 'react-router-dom'
import { useGetProductByIdQuery } from '../../api/api'
import calculatePercent from '../../shared/calculatePercent'
import { useCart } from '../../shared/hooks/useCart'
import styles from './ProductPage.module.css'

export default function ProductPage() {
	const { id } = useParams()
	const { data: productsById = [], isLoading: isProductsById } =
		useGetProductByIdQuery(id)
	const { cart, addToCart, increase, decrease } = useCart()

	if (isProductsById) return <p>Loading...</p>

	const cartItem = cart.find(item => item.id === productsById.id)
	const quantity = cartItem ? cartItem.quantity : 0

	return (
		<div className={styles.productCard}>
			<div className={styles.left__side}>
				<img src={productsById.image} alt={productsById.title} />
			</div>

			<div className={styles.right__side}>
				<h2 className={styles.productCard__title}>{productsById.title}</h2>

				{productsById.discont_price ? (
					<div className={styles.priceWrapper}>
						<span className={styles.price}>${productsById.discont_price}</span>
						<span className={styles.price__old}>${productsById.price}</span>
						<span className={styles.discountIcon}>
							-
							{calculatePercent(productsById.price, productsById.discont_price)}
							%
						</span>
					</div>
				) : (
					<span className={styles.price}>${productsById.price}</span>
				)}

				<div className={styles.cart__inf}>
					<div className={styles.quantityControls}>
						<button
							className={styles.decrement}
							onClick={() => decrease(productsById.id)}
							disabled={quantity === 0}
						>
							<span className={styles.inner}>-</span>
						</button>

						<span className={styles.quantity}>{quantity}</span>

						<button
							className={styles.increment}
							onClick={() => increase(productsById.id)}
						>
							<span className={styles.inner}>+</span>
						</button>
					</div>

					<button
						className={styles.cart__btn}
						onClick={() => addToCart(productsById)}
						disabled={quantity > 0}
					>
						{quantity > 0 ? 'Already in cart' : 'Add to cart'}
					</button>
				</div>

				<h3 className={styles.productCard__subtitle}>Description</h3>
				<p className={styles.productCard__description}>
					{productsById.description}
				</p>
			</div>
		</div>
	)
}
