<Component {nextStep} {prevStep} {errors}></Component>

<script>
    import FirstStep from "./Pages/FirstStep.svelte";
    import SecondStep from "./Pages/SecondStep.svelte";
    import ThirdStep from "./Pages/ThirdStep.svelte";
    import {errorStore} from "./../../stores/ErrorStore.svelte.js"
    import {onMount} from "svelte";

    let errors = $derived(errorStore.errors.current);

    let currentIndex = $state(0);

    const steps = [
        { component: FirstStep },
        { component: SecondStep },
        { component: ThirdStep }
    ];

    let Component = $derived(steps[currentIndex].component);

    onMount(() => {
        const saved = parseInt(localStorage.getItem("currentStep"));
        if (!isNaN(saved) && saved >= 0 && saved < steps.length) {
            currentIndex = saved;
        }

        errorStore.clearErrors();
    })

    $effect(() => {
        localStorage.setItem("currentStep", currentIndex);
    })

    function nextStep() {
        if(currentIndex < steps.length - 1) {
            currentIndex++;
        }
    }

    function prevStep() {
        errorStore.clearErrors();
        if(currentIndex > 0) {
            currentIndex--;
        }
    }
</script>
