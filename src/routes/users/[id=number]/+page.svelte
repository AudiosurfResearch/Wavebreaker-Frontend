<script lang="ts">
	import UserDisplay from '#lib/components/users/UserDisplay.svelte';
    import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<UserDisplay user={data.player} />
