import ReactDOM from 'react-dom'
import X from '../../../public/X.svg'
import styles from './Modal.module.css'

export default function Modal({ open, onClose }) {
	if (!open) return null

	return ReactDOM.createPortal(
		<div className='modal'>
			<div className={styles.overlay} onClick={onClose}>
				<div className={styles.window} onClick={e => e.stopPropagation()}>
					<h2 className={styles.title}>Congratulations!</h2>
					<p className={styles.info}>
						Your order has been successfully placed on the website.
						<br /> <br /> A manager will contact you shortly to confirm your
						order.
					</p>
					<button className={styles.close} onClick={onClose}>
						<img src={X} />
					</button>
				</div>
			</div>
		</div>,
		document.getElementById('modal-root')
	)
}
