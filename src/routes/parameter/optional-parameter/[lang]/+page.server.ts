const greetings = {
	en: 'Hello',
	fr: 'Bonjour',
	es: 'Hola'
};

export function load({ params }) {
	return {
		greeting: greetings[params.lang ?? 'en']
	};
}
