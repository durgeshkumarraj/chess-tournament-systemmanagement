<script lang="ts">
	let {
		name = $bindable(''),
		email = $bindable(''),
		rating = $bindable(1000),
		onSubmit
	}: {
		name?: string;
		email?: string;
		rating?: number;
		onSubmit: () => void;
	} = $props();
</script>

<div class="player-form">
	<input
		type="text"
		placeholder="Player Name"
		bind:value={name}
		required
	/>

	<input
		type="email"
		placeholder="Email"
		bind:value={email}
		required
	/>

	<input
		type="number"
		placeholder="Rating"
		bind:value={rating}
		min="0"
	/>

	<button onclick={onSubmit}>
		Save Player
	</button>
</div>

<style>
	.player-form {
		display: flex;
		flex-direction: column;
		gap: 10px;
		max-width: 400px;
	}

	input {
		padding: 10px;
		font-size: 16px;
	}

	button {
		padding: 10px;
		cursor: pointer;
	}
</style>
