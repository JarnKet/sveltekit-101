import * as database from '$lib/server/database.js';

export function load({ cookies }) {
	let userid = cookies.get('userid');

	if (!userid) {
		userid = crypto.randomUUID();
		cookies.set('userid', userid, { path: '/new-form' });
	}

	return {
		todos: database.getTodos(userid)
	};
}
