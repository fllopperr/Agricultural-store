import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './assets/global.css'
import Router from './routes/routes'
import { store } from './store/store'

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<Provider store={store}>
			<Router />
		</Provider>
	</StrictMode>
)
