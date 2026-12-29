<script lang="ts">
	import type { PlayerResponse } from '#lib/api/index.js';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import AccountTypeBadge from './AccountTypeBadge.svelte';

	let { user }: { user: PlayerResponse } = $props();
</script>

<div
	class="flex flex-col items-center gap-y-2
    md:flex-row md:space-x-5"
>
	<Avatar.Root class="w-46 h-46">
		<Avatar.Image src={user.avatarUrl} alt="Avatar of {user.username}" />
		<Avatar.Fallback>{user.username}</Avatar.Fallback>
	</Avatar.Root>
	<div class="flex flex-col items-center space-y-2 md:items-start">
		<h1 class="max-w-sm text-3xl font-bold break-all md:text-5xl lg:max-w-4xl">
			{user.username}
		</h1>
		<AccountTypeBadge accountType={user.accountType} />
	</div>
</div>
