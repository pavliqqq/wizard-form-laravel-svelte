<tr class="border-b border-gray-300 text-sm">
    <th class="hidden">{ member.id }</th>
    <td class="p-3">
        <img
            src={`/storage/${member.photo}`}
            alt={member.full_name}
            class="h-10 w-10 object-cover rounded-full"
        />
    </td>
    <td class="p-3 break-words max-w-[200px]">{ member.full_name }</td>
    <td class="p-3 break-words max-w-[200px]">
        { member.report_subject }
    </td>
    <td class="p-3 whitespace-nowrap">
        <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.email}`}
            target="_blank"
            class="text-blue-600 hover:underline"
            data-testid="email-link"
        >
            { member.email }
        </a>
    </td>
    {#if adminStore.isAdmin.current}
        <td class="p-3 whitespace-nowrap">
            <button
                onclick={() => editMember(member)}
                class="underline text-orange-600"
            >
                Edit
            </button>
        </td>
        <td class="p-3 whitespace-nowrap">
            <button
                onclick={() => deleteMember(member.id)}
                class="underline text-red-600"
            >
                Delete
            </button>
        </td>
        <td class="p-3 whitespace-nowrap">
            <button
                onclick={() => toggleMember(member)}
                class={member.visibility ? 'text-green-600 underline' : 'text-gray-400 underline'}
            >
                {member.visibility ? "Visible" : "Hidden"}
            </button>
        </td>
    {/if}
</tr>

<script>
    import {adminStore} from "./../../../stores/AdminStore.svelte.js";
    let {member, editMember, deleteMember, toggleMember} = $props();
</script>
