<label class="cursor-pointer {classFileInput}">
    <span class="inline-block p-2 rounded bg-blue-500 text-white hover:bg-blue-600">Choose {name}</span>

    <span class="ml-3 text-gray-500">
        {#if model}
            {model.name}
        {:else}
            No file selected
        {/if}
    </span>
    <input
        {name}
        {type}
        {accept}
        onchange={fileChange}
        class="hidden"
    >
</label>
{#if error}
    <div
        class="text-red-600 text-sm mt-1 truncate"
        title={error}>
        {error}
    </div>
{/if}

<script>
    import {errorStore} from './../../../stores/ErrorStore.svelte.js';

    let {
        name,
        type = "file",
        accept = "image/*",
        classFileInput,
        model = $bindable(),
        errors
    } = $props();

    function fileChange(event) {
        const file = event.target.files[0];

        if (!file) return;

        model = file;

        errorStore.clearError(name);
    }

    let error = $derived(errors[name] ?? null);
</script>
