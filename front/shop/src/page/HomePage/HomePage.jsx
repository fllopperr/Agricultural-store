import { Link } from 'react-router-dom'
import {
	useGetAllCategoriesQuery,
	useGetAllDiscountProductsQuery,
} from '../../api/api'
import bgImage from '../../public/bg-img/bg-img.jpg'
import formImage from '../../public/bg-img/form-img.png'
import calculatePercent from '../../shared/calculatePercent'
import styles from './HomePage.module.css'

export default function HomePage() {
	const { data: categories = [], isLoading: isCategoriesLoading } =
		useGetAllCategoriesQuery()
	const { data: discountProducts = [], isLoading: isDiscountProductsLoading } =
		useGetAllDiscountProductsQuery()

	if (isCategoriesLoading || isDiscountProductsLoading)
		return <div>Loading...</div>

	return (
		<>
			<section className={styles.offer}>
				<img src={bgImage} className={styles.offer__img} alt='bgImage' />
				<h1 className={styles.offer__title}>
					Amazing Discount on Garden Products!
				</h1>
				<button className={styles.offer__btn}>Check out</button>
			</section>
			<section className={styles.category}>
				<h2 className={styles.category__title}>Categories</h2>
				<Link to='/category'>
					<button className={styles.category__btn}>All categories</button>
				</Link>
				<ul className={styles.category__list}>
					{categories
						.map(category => (
							<li key={category.id} className={styles.category__item}>
								<Link to={`/categories/${category.id}`}>
									<img src={category.image} alt={category.title} />
								</Link>
								<p>{category.title}</p>
							</li>
						))
						.slice(0, 4)}
				</ul>
				<form id='discountForm' className={styles.form}>
					<h3 className={styles.form__title}>5% off on the first order</h3>
					<img src={formImage} alt='formImage' className={styles.form__img} />
					<div className={styles.input__container}>
						<input
							type='text'
							name='name'
							placeholder='Name'
							className={styles.form__input}
						/>
						<input
							type='phone'
							name='phone'
							placeholder='Phone number'
							className={styles.form__input}
						/>
						<input
							type='email'
							name='email'
							placeholder='Email'
							className={styles.form__input}
						/>
						<button type='submit' className={styles.form__btn}>
							Get a discount
						</button>
					</div>
				</form>
			</section>
			<section className={styles.sale}>
				<h2 className={styles.sale__title}>Sale</h2>
				<Link to='/discount-products'>
					<button className={styles.sale__btn}>All sales</button>
				</Link>
				<ul className={styles.sale__list}>
					{discountProducts
						.map(products => (
							<li key={products.id} className={styles.sale__item}>
								<Link to={`/product/${products.id}`}>
									<img src={products.image} alt={products.title} />
									<p>{products.title}</p>
									<span className={styles.price}>
										${products.discont_price}
									</span>
									<span className={styles.price__old}>${products.price}</span>
									<span className='discountIcon'>
										-{calculatePercent(products.price, products.discont_price)}%
									</span>
								</Link>
							</li>
						))
						.slice(0, 4)}
				</ul>
			</section>
		</>
	)
}
