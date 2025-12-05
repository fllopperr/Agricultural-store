import instagram from '../../public/ic-instagram.svg'
import whatsapp from '../../public/ic-whatsapp.svg'
import YandexMap from '../Ymap/YandexMap'
import styles from './Footer.module.css'

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<h2 className={styles.footer__title}>Contact</h2>
			<div className={styles.footer__sectionTop}>
				<section className={styles.footer__sectionPhone}>
					<h3 className={styles.footer__subtitle}>Phone</h3>
					<p>+7 (499) 350-66-04</p>
				</section>
				<section className={styles.footer__sectionSocial}>
					<h3 className={styles.footer__subtitle}>Social</h3>
					<ul>
						<li>
							<img src={instagram} alt='instagram' />
						</li>
						<li>
							<img src={whatsapp} alt='whatsapp' />
						</li>
					</ul>
				</section>
			</div>
			<div className={styles.footer__sectionBottom}>
				<section className={styles.footer__sectionAddress}>
					<h3 className={styles.footer__subtitle}>Address</h3>
					<p>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
				</section>
				<section className={styles.footer__sectionWorkingHours}>
					<h3 className={styles.footer__subtitle}>Working Hours</h3>
					<p>24 hours a day</p>
				</section>
			</div>
			<YandexMap />
		</footer>
	)
}
