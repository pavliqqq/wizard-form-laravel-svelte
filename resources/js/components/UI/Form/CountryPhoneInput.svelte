{#key country}
    <div class="flex" use:clickOutsideAction={closeOnClickOutside}>
        <div class="relative">
            <button type="button"
                    class="flex items-center justify-between p-2 cursor-pointer text-gray-500
                bg-gray-100 border border-r-0 border-gray-300 rounded-l hover:bg-gray-200 focus:outline-none"
                    onclick="{() => isOpen = !isOpen}"
            >
                {#if selectedCountryObj}
                    <span class="flag flag-{selectedCountryObj.iso2.toLowerCase()} mr-3"></span>
                    <span class="text-gray-600">+{selectedCountryObj.dialCode}</span>
                {:else}
                    <span>Country</span>
                {/if}
                <svg
                    aria-hidden="true"
                    class="ml-1 w-4 h-4 {isOpen ? 'rotate-180' : ''}"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        fill-rule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                    />
                </svg>
            </button>

            {#if isOpen}
                <div
                    class="absolute z-10 max-w-fit bg-white border border-gray-300 rounded divide-y divide-gray-300 shadow max-h-60 overflow-y-auto bottom-full">
                    <div class="text-sm text-gray-700 max-h-48">
                        <input
                            type="text"
                            class="px-4 py-2 text-gray-900 focus:outline-none w-full sticky top-0"
                            bind:value={searchText}
                            placeholder="Search country"
                        />
                    </div>
                    {#each sortCountries(countriesList, searchText) as country (country.id)}
                        <button
                            type="button"
                            class="inline-flex justify-between py-2 px-4 w-full text-sm hover:bg-gray-100"
                            onclick={() => handleSelect(country.iso2, country.dialCode)}
                        >
                            <span class="flag flag-{country.iso2.toLowerCase()} flex-shrink-0 mr-3"></span>
                            <span class="mr-2">{country.name}</span>
                            <span class="text-gray-500">+{country.dialCode}</span>
                        </button>
                    {/each}
                </div>
            {/if}
        </div>

        <TelInput
            {name}
            {options}
            bind:country
            bind:value={phone}
            class="border border-l-0 p-2 rounded-r w-full outline-none border-gray-300 focus:border-gray-400"
        />
    </div>

    {#if phoneError || countryError}
        <div
            class="text-red-600 text-sm mt-1 truncate"
            title={phoneError || countryError}>
            {phoneError || countryError}
        </div>
    {/if}
{/key}

<script>
    import {TelInput, normalizedCountries} from 'svelte-tel-input';
    import {clickOutsideAction} from 'svelte-tel-input/utils';
    import 'svelte-tel-input/styles/flags.css';

    let {
        name,
        phone = $bindable(),
        country = $bindable(),
        countries,
        errors
    } = $props();

    const options = {
        format: 'national',
        autoPlaceholder: true,
        spaces: true,
    }

    let countriesList = $derived(normalizedCountries.filter(country => countries.includes(country.iso2)));

    let searchText = $state('');
    let isOpen = $state(false);

    let selectedCountryObj = $derived(
        normalizedCountries.find(c => c.iso2 === country)
    );

    function handleSelect(iso2) {
        country = iso2;
        isOpen = false;
    }

    const closeOnClickOutside = () => {
        if (isOpen) {
            isOpen = false;
        }
    }
    const sortCountries = (countries, text) => {
        const normalizedText = text.trim().toLowerCase();
        if (!normalizedText) {
            return countries.sort((a, b) => a.label.localeCompare(b.label));
        }
        return countries.sort((a, b) => {
            const aNameLower = a.name.toLowerCase();
            const bNameLower = b.name.toLowerCase();
            const aStartsWith = aNameLower.startsWith(normalizedText);
            const bStartsWith = bNameLower.startsWith(normalizedText);
            if (aStartsWith && !bStartsWith) return -1;
            if (!aStartsWith && bStartsWith) return 1;
            const aIndex = aNameLower.indexOf(normalizedText);
            const bIndex = bNameLower.indexOf(normalizedText);
            if (aIndex === -1 && bIndex === -1) return a.id.localeCompare(b.id);
            if (aIndex === -1) return 1;
            if (bIndex === -1) return -1;
            const aWeight = aIndex + (aStartsWith ? 0 : 1);
            const bWeight = bIndex + (bStartsWith ? 0 : 1);
            return aWeight - bWeight;
        });
    };

    let phoneError = $derived(errors[name] ?? null);
    let countryError = $derived(errors['country'] ?? null);
</script>
