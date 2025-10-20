<textarea
    {name}
    {placeholder}
    bind:value={model}
    class={classBaseArea || "border p-2 rounded w-full outline-none border-gray-300 focus:border-gray-800" }
></textarea>
{#if error}
    <div
        class="text-red-600 text-sm mt-1 truncate"
        title={error}>
        {error}
    </div>
{/if}

<script>
    let {
        name,
        placeholder,
        classBaseArea,
        model = $bindable(),
        errors
    } = $props();

    let error = $derived(errors[name] ?? null);
</script>
