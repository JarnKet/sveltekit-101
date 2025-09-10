import { redirect, fail } from '@sveltejs/kit';
// import { PASSPHRASE } from '$env/static/private';

import { env } from '$env/dynamic/private';

export function load({ cookies }) {
	if (cookies.get('allowed')) {
		redirect(307, '/env/welcome');
	}
}

export const actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();

		if (data.get('passphrase') === env.PASSPHRASE) {
			cookies.set('allowed', 'true', { path: '/env' });

			redirect(303, 'env/welcome');
		}

		return fail(403, { incorrect: true });
	}
};
