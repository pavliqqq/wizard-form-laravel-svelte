<div class="max-w-7xl mx-auto mt-10 mb-10 px-4 sm:px-6 lg:px-8">
    <div class="bg-white shadow rounded p-4 sm:p-6 max-w-md mx-auto">
        <h2 class="text-lg sm:text-xl text-center font-semibold mb-4">
            Login
        </h2>

        <form onsubmit={preventDefault(login)} class="flex flex-col space-y-4">
            <div class="flex flex-col">
                <BaseInput
                    name="email"
                    placeholder="email"
                    bind:model={Data.email}
                    {errors}
                />
            </div>

            <div class="flex flex-col">
                <BaseInput
                    name="password"
                    type="password"
                    placeholder="password"
                    bind:model={Data.password}
                    {errors}
                />
            </div>

            <div class="text-right pt-6">
                <button
                    type="submit"
                    class="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded text-sm sm:text-base"
                >
                    Login
                </button>
            </div>
        </form>
    </div>
</div>

<script>
    import BaseInput from './../UI/Form/BaseInput.svelte'
    import {adminStore} from './../../stores/AdminStore.svelte.js'
    import {errorStore} from './../../stores/ErrorStore.svelte.js'
    import {router} from "@inertiajs/svelte";
    import {onMount} from "svelte";

    let errors = $derived(errorStore.errors.current);

    onMount(() => {
        errorStore.clearErrors();
    })

    let Data = $state({
        email: '',
        password: ''
    });

    function preventDefault(fn) {
        return function(event) {
            event.preventDefault();
            fn.call(this, event);
        }
    }
    async function login() {
        try {
            await axios.get("/sanctum/csrf-cookie");

            await axios.post("/api/login", Data);

            router.visit("/members");
        } catch (error) {
            if (error.response) {
                if (error.response.status === 422) {
                    errorStore.showErrors(error.response.data.errors);
                }
                if (error.response.status === 403) {
                    errorStore.showErrors({ email: [error.response.data.message] });
                }
            }
        }
    }
</script>
