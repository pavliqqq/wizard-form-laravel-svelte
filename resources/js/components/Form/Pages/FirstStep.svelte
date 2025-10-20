<div class="max-w-2xl mx-auto mt-10 mb-10 p-6 bg-white shadow rounded">
    <h2 class="text-xl text-center font-semibold mb-6">
        To participate in the conference, please fill out the form
    </h2>

    <div class="flex flex-col gap-4">
        <div class="flex flex-col">
            <BaseInput
                name="first_name"
                placeholder="First Name"
                bind:model={Data.firstName}
                errors={errors}
            />
        </div>
        <div class="flex flex-col">
            <BaseInput
                name="last_name"
                placeholder="Last Name"
                bind:model={Data.lastName}
                errors={errors}
            />
        </div>
        <div class="flex flex-col">
            <BirthdateInput
                bind:model={Data.birthdate}
                errors={errors}
            />
        </div>
        <div class="flex flex-col">
            <BaseInput
                name="report_subject"
                placeholder="Report Subject"
                bind:model={Data.reportSubject}
                errors={errors}
            />
        </div>
        <div class="flex flex-col">
            <CountryPhoneInput
                name="phone"
                bind:country={Data.country}
                bind:phone={Data.phone}
                {countries}
                {errors}
            />
        </div>
        <div class="flex flex-col">
            <BaseInput
                name="email"
                type="email"
                placeholder="Email"
                bind:model={Data.email}
                errors={errors}
            />
        </div>
    </div>

    <div class="text-right pt-6">
        <button
            onclick={action}
            class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded transition-colors duration-200"
        >
            Next
        </button>
    </div>
</div>

<script>
    import BaseInput from './../../UI/Form/BaseInput.svelte';
    import BirthdateInput from './../../UI/Form/BirthdateInput.svelte';
    import {camelToSnakeObj} from './../../../helpers/caseConverter.js';
    import {createFormData} from './../../../helpers/request.js';
    import {errorStore} from './../../../stores/ErrorStore.svelte.js'
    import {formStore} from './../../../stores/FormStore.svolte.js'
    import CountryPhoneInput from "./../../UI/Form/CountryPhoneInput.svelte";
    import {onMount} from "svelte";

    let {nextStep, errors} = $props();
    const Data = $state({
        firstName: "",
        lastName: "",
        birthdate: "",
        reportSubject: "",
        country: "",
        phone: "",
        email: "",
    })
    let memberId = $state(null);
    let originalEmail = $state('');

    onMount(() => {
        const saved = localStorage.getItem("firstStep");
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.assign(Data, parsed)
        }
    })

    let countries = $derived(formStore.countries.current.map((item) => item.code));
    function action() {
        originalEmail = localStorage.getItem("email");

        if (originalEmail === Data.email) {
            updateMember();
        } else createMember();
    }

    async function createMember() {
        localStorage.setItem("firstStep", JSON.stringify(Data));

        const value = camelToSnakeObj(Data);
        try {
            const res = await axios.post("/api/members", value);

            localStorage.setItem("id", res.data.id);
            localStorage.setItem("email", res.data.email);
            nextStep();
        } catch (error) {
            if (error.response && error.response.status === 422) {
                errorStore.showErrors(error.response.data.errors);
            }
        }
    }

    async function updateMember() {
        memberId = localStorage.getItem("id");

        const data = {
            ...Data,
            id: memberId,
        };

        const formData = createFormData(data);
        formData.append("_method", "patch");

        try {
            const res = await axios.post(`/api/members/${data.id}`, formData);
            if (res) {
                nextStep();
            }
        } catch (error) {
            if (error.response && error.response.status === 422) {
                errorStore.showErrors(error.response.data.errors);
            }
        }
    }
</script>

