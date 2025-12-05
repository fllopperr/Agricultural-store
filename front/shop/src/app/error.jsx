import { Link, useRouteError } from 'react-router-dom'
import styles from '../assets/Error.module.css'
import Footer from '../components/footer/Footer'
import Header from '../components/header/Header'
import ErrorBG from '../public/404.jpg'

export default function Error() {
	const error = useRouteError()

	console.error(error)

	return (
		<div className={styles.errorContainer}>
			<Header />
			<div className={styles.errorContent}>
				<img
					src={ErrorBG}
					alt='404 Error - Page Not Found'
					className={styles.errorImage}
				/>
				<h1 className={styles.errorTitle}>Page Not Found</h1>
				<p className={styles.errorMessage}>
					We're sorry, the page you requested could not be found.
					<br />
					Please go back to the homepage.
				</p>
				<Link to='/'>
					<button className={styles.homeButton}>Go Home</button>
				</Link>
			</div>
			<Footer />
		</div>
	)
}
