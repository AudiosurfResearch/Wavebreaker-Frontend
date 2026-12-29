<script lang="ts">
	import { AccountType } from '#lib/api/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Shield } from '@lucide/svelte';

	let { accountType }: { accountType: AccountType } = $props();
</script>

{#if accountType == AccountType.MODERATOR}
	<Badge variant="destructive">
		<Shield data-icon="inline-start" />
		Moderator
	</Badge>
{:else if accountType == AccountType.TEAM}
	<Badge variant="default">Wavebreaker Team</Badge>
{/if}
