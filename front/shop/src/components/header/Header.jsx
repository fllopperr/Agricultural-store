import { NavLink } from 'react-router-dom'
import basketEmpty from '../../public/basket=empty.jpg'
import logo from '../../public/logo.jpg'
import { useCart } from '../../shared/hooks/useCart'
import styles from './Header.module.css'

export default function Header() {
	const { cart } = useCart()

	const quantity = cart.reduce((acc, item) => acc + item.quantity, 0)

	return (
		<>
			<header className={styles.header}>
				<img src={logo} className={styles.header__logo} alt='logo' />
				<nav className={styles.nav}>
					<ul>
						<li>
							<NavLink
								to='/'
								className={styles.nav__link}
								style={({ isActive }) => ({
									color: isActive ? 'var(--green)' : 'var(--black)',
								})}
							>
								Main Page
							</NavLink>
						</li>
						<li>
							<NavLink
								to='/category'
								className={styles.nav__link}
								style={({ isActive }) => ({
									color: isActive ? 'var(--green)' : 'var(--black)',
								})}
							>
								Categories
							</NavLink>
						</li>
						<li>
							<NavLink
								to='/products'
								className={styles.nav__link}
								style={({ isActive }) => ({
									color: isActive ? 'var(--green)' : 'var(--black)',
								})}
							>
								All products
							</NavLink>
						</li>
						<li>
							<NavLink
								to='/discount-products'
								className={styles.nav__link}
								style={({ isActive }) => ({
									color: isActive ? 'var(--green)' : 'var(--black)',
								})}
							>
								All sales
							</NavLink>
						</li>
					</ul>
				</nav>
				{quantity > 0 ? (
					<span>
						<NavLink to='/cart'>
							<img
								src={basketEmpty}
								className={styles.header__basket}
								alt='basket'
							/>
							<span className={styles.quantity}>{quantity}</span>
						</NavLink>
					</span>
				) : (
					<span>
						<NavLink to='/cart'>
							<img
								src={basketEmpty}
								className={styles.header__basket}
								alt='basket'
							/>
						</NavLink>
					</span>
				)}
			</header>
		</>
	)
}
