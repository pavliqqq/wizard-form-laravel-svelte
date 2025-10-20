<div class="max-w-7xl mx-auto mt-10 mb-10 px-4 sm:px-6 lg:px-8">
    <div class="bg-white shadow rounded p-4 sm:p-6">
        <h2 class="text-lg sm:text-xl text-center font-semibold mb-4">
            All Members
        </h2>

        {#if members && members.length > 0}
            <div class="overflow-x-auto" transition:fade>
                <BaseTable
                    headers={tableHeaders}
                >
                    {#each members as member (member.id)}
                        {#if isEdit(member.id)}
                            <BaseMemberRowEdit
                                memberId={member.id}
                                memberPhoto={member.photo}
                                photoPreview={editPhotoPreview}
                                bind:photo={editPhoto}
                                bind:fullName={editForm.fullName}
                                bind:reportSubject={editForm.reportSubject}
                                bind:email={editForm.email}
                                update={updateMemberHandler}
                                cancelEdit={cancelEditMember}
                                {errors}
                            />
                        {:else}
                            <BaseMemberRow
                                member={member}
                                editMember={changeMember}
                                deleteMember={deleteMemberHandler}
                                toggleMember={toggleMemberVisibilityHandler}
                            />
                        {/if}
                    {/each}
                </BaseTable>
            </div>
        {:else}
            <div class="flex items-center justify-center">
                <Loading color="red"></Loading>
            </div>
        {/if}
    </div>
</div>

<script>
    import BaseTable from './../UI/Form/BaseTable.svelte'
    import BaseMemberRow from "./../UI/Form/BaseMemberRow.svelte";
    import BaseMemberRowEdit from "./../UI/Form/BaseMemberRowEdit.svelte";
    import Loading from "./../UI/Loading.svelte"
    import {createFormData} from "./../../helpers/request.js"
    import {adminStore} from './../../stores/AdminStore.svelte.js'
    import {errorStore} from './../../stores/ErrorStore.svelte.js'
    import { fade } from 'svelte/transition'
    import {onMount} from "svelte";

    let members = $state([]);

    let errors = $derived(errorStore.errors.current);

    let editMemberId = $state(null);
    let editPhoto = $state(null);
    let editPhotoPreview = $derived(
        editPhoto ? URL.createObjectURL(editPhoto) : null
    );

    $effect(() => {
        const url = editPhotoPreview;

        return () => {
            if (url) {
                URL.revokeObjectURL(url);
            }
        }
    })

    const baseHeaders = ["Photo", "Full Name", "Report Subject", "Email"];
    const adminHeaders = ["Edit", "Delete", "Update"];
    let tableHeaders = $derived(
        adminStore.isAdmin.current ? [...baseHeaders, ...adminHeaders] : baseHeaders
    )

    onMount(async () => {
        await adminStore.checkUser();
        await getMembers();

        errorStore.clearErrors();
    })

    function isEdit(id) {
        return editMemberId === id;
    }

    let editForm = $state({
        fullName: "",
        reportSubject: "",
        email: "",
    })

    function resetPhoto() {
        editPhoto = null;
        editPhotoPreview = null;
    }

    function changeMember(member) {
        editMemberId = member.id;
        editForm = {
            fullName: member.full_name,
            reportSubject: member.report_subject,
            email: member.email
        }
        resetPhoto();
    }

    function cancelEditMember() {
        editMemberId = null;
        editForm = {fullName: "", reportSubject: "", email: ""};
        resetPhoto();
    }

    async function getMembers() {
        try {
            let res;
            if (adminStore.isAdmin.current) {
                res = await axios.get("/api/members");
            } else {
                res = await axios.get("/api/members?filter[visibility]=true");
            }
            members = res.data.members;
        } catch (error) {
            console.log("Failed to get members", error);
        }
    }

    async function updateMemberHandler(id) {
        const Data = {
            full_name: editForm.fullName,
            reportSubject: editForm.reportSubject,
            email: editForm.email,
            photo: editPhoto
        };

        const formData = createFormData(Data);
        formData.append("_method", "patch");

        try {
            await axios.post(`api/admin/members/${id}`, formData);
            editMemberId = null;
            resetPhoto();
            await getMembers();
        } catch (error) {
            if (error.response && error.response.status === 422) {
                errorStore.showErrors(error.response.data.errors);
            }
        }
    }

    async function toggleMemberVisibilityHandler(member) {
        try {
            const res = await axios.post(
                `api/admin/members/toggle/${member.id}`,
                null,
            );
            member.visibility = res.data.visible;
        } catch (error) {
            console.error("Failed to toggle visibility:", error);
        }
    }

    async function deleteMemberHandler(id) {
        try {
            await axios.delete(`api/admin/members/${id}`);
            await getMembers();
        } catch (e) {
            console.error("Failed to delete member", e);
        }
    }
</script>
