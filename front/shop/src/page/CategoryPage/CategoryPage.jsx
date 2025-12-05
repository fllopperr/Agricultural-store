import { Link } from 'react-router-dom'
import { useGetAllCategoriesQuery } from '../../api/api'
import styles from '../HomePage/HomePage.module.css'

export default function CategoryPage() {
	const { data: categories = [], isLoading: isCategoriesLoading } =
		useGetAllCategoriesQuery()

	if (isCategoriesLoading) return <div>Loading...</div>

	return (
		<>
			<section>
				<h2 className={styles.category__title}>Categories</h2>
				<ul className={styles.category__list}>
					{categories.map(category => (
						<li key={category.id} className={styles.category__item}>
							<Link to={`/categories/${category.id}`}>
								<img
									src={category.image}
									alt={category.title}
									style={{
										width: '248px',
										height: '350px',
										objectFit: 'cover',
									}}
								/>
								<p>{category.title}</p>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</>
	)
}
