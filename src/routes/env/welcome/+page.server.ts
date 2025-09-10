import { redirect } from '@sveltejs/kit';
import { error } from '@sveltejs/kit';

export function load({ cookies }) {
	if (!cookies.get('allowed')) {
		error(403, 'Forbidden');
	}
}

export const actions = {
	default: async ({ cookies }) => {
		cookies.delete('allowed', { path: '/env' });

		redirect(303, '/env');
	}
};
