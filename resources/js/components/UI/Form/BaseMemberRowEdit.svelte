<tr class="border-b border-gray-300 bg-white hover:bg-gray-50 text-sm">
    <th class="hidden">{ memberId }</th>
    <td class="p-3">
        <label class="block w-10 h-10 cursor-pointer relative">
            <img
                src={photoPreview || `/storage/${memberPhoto}`}
                alt=""
                class="h-10 w-10 object-cover rounded-full"
            />
            <FileInput
                name="photo"
                bind:model={photo}
                maxSizeKb="500"
                classFileInput="absolute cursor-pointer w-full h-full inset-0 opacity-0 -translate-2.5"
                {errors}
            />
        </label>
    </td>
    <td class="p-3 break-words max-w-[180px]">
        <BaseInput
            name="full_name"
            bind:model={fullName}
            {errors}
        />
    </td>
    <td class="p-3 break-words max-w-[180px]">
        <BaseInput
            name="report_subject"
            bind:model={reportSubject}
            {errors}
        />
    </td>
    <td class="p-3 break-words max-w-[200px]">
        <BaseInput
            name="email"
            bind:model={email}
            {errors}
        />
    </td>
    <td class="p-3 whitespace-nowrap">
        <button
            class="inline-block bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
            onclick={() => update(memberId)}
        >
            Update
        </button>
    </td>
    <td class="p-3 whitespace-nowrap">
        <button
            class="ml-2 text-sm text-gray-500 hover:underline"
            onclick={cancelEdit}
        >
            Cancel
        </button>
    </td>
</tr>

<script>
import FileInput from "./FileInput.svelte";
import BaseInput from "./BaseInput.svelte";

let {
    memberId,
    memberPhoto,
    photo = $bindable(),
    photoPreview,
    fullName = $bindable(),
    reportSubject = $bindable(),
    email = $bindable(),
    update,
    cancelEdit,
    errors
} = $props();
</script>
