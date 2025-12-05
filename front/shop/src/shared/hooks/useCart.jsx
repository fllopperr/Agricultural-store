import { useDispatch, useSelector } from 'react-redux'
import {
	addToCart,
	decrease,
	increase,
	removeFromCart,
} from '../../store/cart/cart.slice'
export const useCart = () => {
	const dispatch = useDispatch()
	const cart = useSelector(state => state.cart)
	const totalQuantity = useSelector(state => state.cart.totalQuantity)

	return {
		cart,
		totalQuantity,
		addToCart: product => dispatch(addToCart(product)),
		increase: id => dispatch(increase(id)),
		decrease: id => dispatch(decrease(id)),
		removeFromCart: id => dispatch(removeFromCart(id)),
	}
}
