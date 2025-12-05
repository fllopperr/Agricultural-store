import { YMaps, useYMaps } from '@pbe/react-yandex-maps'
import { useEffect, useRef } from 'react'

function MapComponent() {
	const mapRef = useRef(null)
	const ymaps = useYMaps(['Map'])

	useEffect(() => {
		if (!ymaps || !mapRef.current) {
			return
		}

		new ymaps.Map(mapRef.current, {
			center: [55.76, 37.64],
			zoom: 10,
		})
	}, [ymaps])

	return <div ref={mapRef} style={{ width: '1360px', height: '350px' }} />
}

export default function YandexMap() {
	return (
		<YMaps
			query={{
				apikey: '4ce0c543-1374-4b6f-8815-905ee2372652',
				lang: 'ru_RU',
			}}
		>
			<MapComponent />
		</YMaps>
	)
}
