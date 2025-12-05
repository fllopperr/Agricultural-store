import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCreateOrderMutation } from '../../api/order.api'
import Modal from '../../components/ui/Modal/Modal'
import X from '../../public/X.svg'
import { useCart } from '../../shared/hooks/useCart'
import { useOrderForm } from '../../shared/hooks/useOrderForm'
import styles from './CartPage.module.css'

export default function CartPage() {
	const { cart, increase, decrease, removeFromCart, clearCart } = useCart()
	const { value, errors, handleChange, validate } = useOrderForm()
	const [createOrder, { isLoading }] = useCreateOrderMutation()
	const [modalOpen, setModalOpen] = useState(false)

	const handleSubmit = async () => {
		if (!validate()) return

		const orderData = {
			customer: value,
			items: cart,
			totalPrice,
		}

		try {
			await createOrder(orderData).unwrap()

			setModalOpen(true)
			clearCart()
		} catch (err) {
			console.error('Order error:', err)
		}
	}

	useEffect(() => {
		if (modalOpen) {
			document.body.classList.add('modal-open')
		} else {
			document.body.classList.remove('modal-open')
		}
	}, [modalOpen])

	const totalPrice = cart.reduce(
		(sum, item) => sum + item.quantity * (item.discont_price || item.price),
		0
	)

	return (
		<div className={styles.cart}>
			<h2 className={styles.cart__title}>Shopping cart</h2>
			<Link to='/'>
				<button className={styles.cart__btn}>Back to the store</button>
			</Link>

			<Modal open={modalOpen} onClose={() => setModalOpen(false)} />

			{cart.length === 0 ? (
				<>
					<p>Looks like you have no items in your basket currently</p>
					<Link to='/products'>
						<button className={styles.cart__btnBack}>Continue Shopping</button>
					</Link>
				</>
			) : (
				<div className={styles.cartItem}>
					<div className={styles.cartItem__list}>
						{cart.map(item => (
							<div className={styles.cartItem__item} key={item.id}>
								<Link to={`/product/${cart.id}`}>
									<img
										src={item.image}
										alt={item.title}
										className={styles.cartItem__image}
									/>
								</Link>
								<div className={styles.cartItem__info}>
									<h3>{item.title}</h3>
									<button
										className={styles.btn__x}
										onClick={() => removeFromCart(item.id)}
									>
										<img src={X} className={styles.delete} />
									</button>
									<div className={styles.priceWrapper}>
										<div className={styles.quantityControls}>
											<button
												className={styles.decrement}
												onClick={() => decrease(item.id)}
											>
												<span className={styles.inner}>-</span>
											</button>
											<span>{item.quantity}</span>
											<button
												className={styles.increment}
												onClick={() => increase(item.id)}
											>
												<span className={styles.inner}>+</span>
											</button>
										</div>
										{item.discont_price ? (
											<>
												<span className={styles.price}>
													$
													{(
														(item.discont_price || item.price) * item.quantity
													).toFixed(2)}
												</span>
												<span className={styles.discount__price}>
													${(item.price * item.quantity).toFixed(2)}
												</span>
											</>
										) : (
											<span className={styles.price}>
												${(item.discont_price || item.price) * item.quantity}
											</span>
										)}
									</div>
								</div>
							</div>
						))}
					</div>
					<div className={styles.cart__form}>
						<h2>Order Details</h2>
						<div className={styles.cart__quantity}>
							{cart.reduce((acc, item) => acc + item.quantity, 0)} items
						</div>
						<div className={styles.cart__price}>
							<div className={styles.cart__priceTitle}>Total</div>
							<span className={styles.cart__priceSum}>
								${totalPrice.toFixed(2)}
							</span>
						</div>
						<input
							type='text'
							name='name'
							placeholder='Name'
							value={value.name}
							onChange={handleChange}
						/>
						{errors.name && <p className={styles.error}>{errors.name}</p>}
						<input
							type='text'
							name='phone'
							placeholder='Phone number'
							value={value.phone}
							onChange={handleChange}
						/>
						{errors.phone && <p className={styles.error}>{errors.phone}</p>}
						<input
							type='email'
							name='email'
							placeholder='Email'
							value={value.email}
							onChange={handleChange}
						/>
						{errors.email && <p className={styles.error}>{errors.email}</p>}
						<button onClick={handleSubmit} disabled={isLoading}>
							{isLoading ? 'Sending...' : 'Order'}
						</button>
					</div>
				</div>
			)}
		</div>
	)
}
