<button
    onclick={logout}
    class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
    type="button"
>
    Logout
</button>

<script>
    import {router} from "@inertiajs/svelte";
    import {adminStore} from "./../../stores/AdminStore.svelte.js";
    import {errorStore} from "./../../stores/ErrorStore.svelte.js"

    async function logout() {
        try {
            await axios.get("/sanctum/csrf-cookie");

            await axios.post("/api/logout", null);

            adminStore.reset();

            errorStore.clearErrors();

            router.reload();
        } catch (e) {
            console.error("Logout failed:", e);
        }
    }
</script>
