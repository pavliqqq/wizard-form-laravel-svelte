<script>
    let {headers, children} = $props();
</script>

<table
    class="min-w-full rounded overflow-hidden"
>
    <thead class="bg-gray-100">
    <tr>
        {#each headers as header, index (index)}
            <th class="p-3 text-left border-b text-sm border-gray-300">
                {header}
            </th>
        {/each}
    </tr>
    </thead>
    <tbody>
    {@render children()}
    </tbody>
</table>
