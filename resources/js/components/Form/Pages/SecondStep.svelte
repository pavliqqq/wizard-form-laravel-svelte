<div class="max-w-2xl mx-auto mt-10 mb-10 p-6 bg-white shadow rounded">
    <h2 class="text-xl text-center font-semibold mb-6">
        To participate in the conference, please fill out the form
    </h2>

    <div class="space-y-4 mb-4">
        <div class="flex flex-col">
            <BaseInput
                name="company"
                placeholder="Company"
                bind:model={Data.company}
                {errors}
            />
        </div>

        <div class="flex flex-col">
            <BaseInput
                name="position"
                placeholder="Position"
                bind:model={Data.position}
                {errors}
            />
        </div>

        <div class="flex flex-col">
            <BaseTextArea
                name="about_me"
                placeholder="About Me"
                bind:model={Data.aboutMe}
                {errors}
            />
        </div>

        <div class="flex flex-col">
            <FileInput
                name="photo"
                bind:model={Data.photo}
                {errors}
            />
        </div>
    </div>

    <div class="flex justify-between pt-2">
        <button
            onclick={prevStep}
            class="bg-gray-300 hover:bg-gray-400 text-black px-6 py-2 rounded transition-colors duration-200"
        >
            Back
        </button>

        <button
            onclick={submit}
            class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded transition-colors duration-200"
        >
            Next
        </button>
    </div>
</div>

<script>
    import BaseInput from './../../UI/Form/BaseInput.svelte';
    import {createFormData} from './../../../helpers/request.js';
    import BaseTextArea from "./../../UI/Form/BaseTextArea.svelte";
    import FileInput from "./../../UI/Form/FileInput.svelte";
    import {errorStore} from './../../../stores/ErrorStore.svelte.js'
    import {onMount} from "svelte";

    let {nextStep, prevStep, errors} = $props();

    let Data = $state({
        id: "",
        company: "",
        position: "",
        aboutMe: "",
        photo: null,
    })

    onMount(() => {
        const saved = localStorage.getItem("secondStep");
        Data.id = localStorage.getItem("id");
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.assign(Data, parsed);
        }
    })

    async function submit() {
        localStorage.setItem("secondStep", JSON.stringify(Data));

        const formData = createFormData(Data);
        formData.append("_method", "patch");

        try{
            const res = await axios.post(`/api/members/${Data.id}`, formData);
            if (res) {
                localStorage.setItem("count", res.data.count);
                nextStep();
            }
        } catch (error) {
            if (error.response && error.response.status === 422) {
                errorStore.showErrors(error.response.data.errors);
            }
        }
    }
</script>
