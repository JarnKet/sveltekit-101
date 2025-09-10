import { redirect } from '@sveltejs/kit';

export function load({ cookies, url }) {
	if (!cookies.get('logged_in')) {
		redirect(303, `/route-group/login?redirectTo=${url.pathname}`);
	}
}
