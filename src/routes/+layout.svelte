<!-- <script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()} -->

<script lang="ts">
	import { page, navigating, updated } from '$app/state';

	let { children } = $props();

	let previous = $state();
	let start = $state();
	let end = $state();

	$effect(() => {
		if (navigating.to) {
			start = Date.now();
			end = null;
			previous = { ...navigating };
		} else {
			end = Date.now();
		}
	});
</script>

<nav>
	<a aria-current={page.url.pathname === '/'} href="/">home</a>
	<a aria-current={page.url.pathname === '/about'} href="/about">about</a>
	<a aria-current={page.url.pathname === '/blog'} href="/blog">blog</a>
	<a aria-current={page.url.pathname === '/a/deeply/nested/route'} href="/a/deeply/nested/route"
		>deeply page</a
	>
	<a aria-current={page.url.pathname === '/form'} href="/form">form</a>
	<a aria-current={page.url.pathname === '/roll'} href="/roll">roll</a>
	<a href="/new-form">new form</a>

	<a href="/expected">expected error</a>
	<a href="/unexpected">unexpected error</a>

	<a href="/redirect">redirect</a>

	<a href="/slow-page" data-sveltekit-preload-data>slow page</a>

	<a href="/reload-page" data-sveltekit-reload>reload page</a>

	<a href="/parameter/optional-parameter/en">optional parameter</a>

	<a href="/colors">Param Matchers</a>

	<a href="/route-group">Route Group</a>

	<a href="/both-load">Both Load</a>

	<a href="/get-parent-data">Get Parent Data</a>

	<a href="/invalidation">Invalidation</a>

	<a href="/env">env</a>

	{#if navigating.to}
		navigating to {navigating.to.url.pathname}
	{/if}
</nav>

{@render children()}

{#if updated.current}
	<div class="toast">
		<p>
			A new version of the app is available

			<button onclick={() => location.reload()}> reload the page </button>
		</p>
	</div>
{/if}
{#if previous && end}
	<p>
		navigated from {previous.from.url.pathname} to {previous.to.url.pathname} in
		<strong>{end - start}ms</strong>
	</p>
{/if}

<style>
	.toast {
		position: fixed;
		left: 0;
		bottom: 0;
		width: 100%;
		padding: 1rem;
		display: flex;
		justify-content: center;
		gap: 1rem;
	}

	.toast p {
		display: flex;
		align-items: center;
		gap: 1rem;
		background: var(--bg-2);
		padding: 0.5rem 0.5rem 0.5rem 1rem;
		border-radius: 4px;
	}
</style>
