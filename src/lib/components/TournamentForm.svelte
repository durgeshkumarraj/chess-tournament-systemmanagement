<script lang="ts">
	let {
		name = $bindable(''),
		location = $bindable(''),
		date = $bindable(''),
		onSave
	}: {
		name?: string;
		location?: string;
		date?: string;
		onSave: () => void;
	} = $props();
</script>

<div class="form">
	<input
		type="text"
		placeholder="Tournament Name"
		bind:value={name}
	/>

	<input
		type="text"
		placeholder="Location"
		bind:value={location}
	/>

	<input
		type="date"
		bind:value={date}
	/>

	<button onclick={onSave}>
		Save Tournament
	</button>
</div>

<style>
	.form {
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 400px;
	}

	input {
		padding: 10px;
		border: 1px solid #ccc;
		border-radius: 6px;
	}

	button {
		padding: 10px;
		cursor: pointer;
		background: #2563eb;
		color: white;
		border: none;
		border-radius: 6px;
	}

	button:hover {
		background: #1d4ed8;
	}
</style>
