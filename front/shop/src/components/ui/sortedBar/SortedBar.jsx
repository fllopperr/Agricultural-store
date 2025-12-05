import { useDispatch } from 'react-redux'
import { setFilters } from '../../../store/sort/sort.slice'
import styles from './sortedBar.module.css'

export default function SortedBar() {
	const dispatch = useDispatch()

	const handler = newValues => {
		dispatch(setFilters(newValues))
	}

	return (
		<div className={styles.sortedBar}>
			<div className={styles.sortedBar__price}>
				<p>Price</p>
				<input
					type='number'
					placeholder='from'
					onChange={e => handler({ priceFrom: Number(e.target.value) || 0 })}
				/>
				<input
					type='number'
					placeholder='to'
					onChange={e =>
						handler({ priceTo: Number(e.target.value) || Infinity })
					}
				/>
			</div>
			<div className={styles.sortedBar__discount}>
				<p>Discounted items</p>
				<input
					type='checkbox'
					onChange={e => handler({ onlyDiscounted: e.target.checked })}
				/>
			</div>
			<div className={styles.sortedBar__sorted}>
				<p>Sorted</p>
				<select onChange={e => handler({ sortOption: e.target.value })}>
					<option value='price-asc'>Cheaper</option>
					<option value='price-desc'>Most expensive</option>
					<option value='discount-asc'>Highly discount</option>
				</select>
			</div>
		</div>
	)
}
