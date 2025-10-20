<BaseInput
    name="birthdate"
    type="date"
    max={maxDate}
    bind:model={model}
    {errors}
/>


<script>
    import BaseInput from './BaseInput.svelte'
    let maxDate = $state(null);

    let { model=$bindable(), errors } = $props();

    $effect.pre(() => {
        const today = new Date();
        today.setFullYear(today.getFullYear() - 16);
        maxDate = today.toISOString().split("T")[0];
    })
</script>
