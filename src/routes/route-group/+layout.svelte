<script>
	let { children } = $props();
</script>

<nav>
	<!-- <a href="/route-group/login">Login</a> -->
	<a href="/route-group/app">App</a>
	<a href="/route-group/account">Account</a>
</nav>

{@render children()}
