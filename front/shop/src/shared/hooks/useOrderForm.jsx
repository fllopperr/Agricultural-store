import { useState } from 'react'

export const useOrderForm = () => {
	const [value, setValue] = useState({
		name: '',
		phone: '',
		email: '',
	})
	const [errors, setErrors] = useState({})

	const validate = () => {
		const newErrors = {}

		if (!value.name.trim()) newErrors.name = 'Name is required'

		if (!/^\+?\d{7,15}$/.test(value.phone))
			newErrors.phone = 'Phone number is invalid'

		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email))
			newErrors.email = 'Email is invalid'

		setErrors(newErrors)

		return Object.keys(newErrors).length === 0
	}

	const handleChange = e => {
		const { name, value } = e.target

		setValue(prev => ({
			...prev,
			[name]: value,
		}))
		setErrors(prev => ({ ...prev, [name]: '' }))
	}
	return {
		value,
		errors,
		handleChange,
		validate,
	}
}
