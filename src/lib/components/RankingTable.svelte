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

<h2>Players</h2>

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
						<button onclick={() => onEdit(player)}>
							Edit
						</button>

						<button onclick={() => onDelete(player.id)}>
							Delete
						</button>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<style>
	table {
		width: 100%;
		border-collapse: collapse;
		margin-top: 20px;
	}

	th,
	td {
		border: 1px solid #ccc;
		padding: 10px;
		text-align: center;
	}

	th {
		background: #f5f5f5;
	}

	button {
		margin: 0 4px;
		padding: 6px 12px;
		cursor: pointer;
	}
</style>
