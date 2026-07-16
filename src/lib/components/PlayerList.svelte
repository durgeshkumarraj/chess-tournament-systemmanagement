<script lang="ts">
	let {
		players = [],
		onEdit,
		onDelete
	}: {
		players?: any[];
		onEdit: (player: any) => void;
		onDelete: (id: number) => void;
	} = $props();
</script>

<h2>Player List</h2>

{#if players.length === 0}
	<p>No players found.</p>
{:else}
	<table>
		<thead>
			<tr>
				<th>ID</th>
				<th>Name</th>
				<th>Email</th>
				<th>Rating</th>
				<th>Actions</th>
			</tr>
		</thead>

		<tbody>
			{#each players as player}
				<tr>
					<td>{player.id}</td>
					<td>{player.name}</td>
					<td>{player.email}</td>
					<td>{player.rating}</td>
					<td>
						<button
							class="edit"
							onclick={() => onEdit(player)}
						>
							Edit
						</button>

						<button
							class="delete"
							onclick={() => onDelete(player.id)}
						>
							Delete
						</button>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<style>
	h2 {
		margin-bottom: 15px;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		margin-top: 15px;
	}

	th,
	td {
		border: 1px solid #ddd;
		padding: 10px;
		text-align: center;
	}

	th {
		background-color: #2563eb;
		color: white;
	}

	tr:nth-child(even) {
		background-color: #f5f5f5;
	}

	button {
		padding: 6px 12px;
		margin: 0 4px;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-weight: bold;
	}

	.edit {
		background-color: #22c55e;
		color: white;
	}

	.delete {
		background-color: #ef4444;
		color: white;
	}

	button:hover {
		opacity: 0.9;
	}
</style>
