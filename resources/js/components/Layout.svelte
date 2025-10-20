<div>
    {#if ready}
        {#if showMap}
            <Map></Map>
        {/if}

        <div class="mt-3 mr-3 text-right">
            {#if adminStore.isAdmin.current}
                <LogoutButton v-if="adminStore.isAdmin"/>
            {/if}
        </div>

        {@render children()}
    {:else}
        <div class="h-screen flex items-center justify-center">
            <Loading color="blue" size="lg"/>
        </div>
    {/if}
</div>

<script>
    import Map from "./Map/Map.svelte";
    import {page} from '@inertiajs/svelte'
    import {adminStore} from './../stores/AdminStore.svelte.js'
    import LogoutButton from './Admin/LogoutButton.svelte'
    import {formStore} from './../stores/FormStore.svolte.js'
    import Loading from './UI/Loading.svelte'
    import {onMount} from "svelte";

    const mapRoute = "/form";

    let showMap = $derived(mapRoute === $page.url);

    let {children} = $props();

    let ready = $derived(formStore.isFormReady.current);

    onMount(() => {
        if (showMap) {
            formStore.getCountries();
        }
    })
</script>
