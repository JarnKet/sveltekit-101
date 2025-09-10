// export function load({ setHeaders }) {
// 	setHeaders({
// 		'Content-Type': 'application/json'
// 	});
// }

export function load({ cookies }) {
	const visited = cookies.get('visited');

	cookies.set('visited', 'true', { path: '/', httpOnly: true, secure: true, sameSite: 'lax' });

	return {
		visited: visited === 'true'
	};
}
