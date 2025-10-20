import {PersistedState} from 'runed'

export const adminStore = {
    isAdmin: new PersistedState('isAdmin', false),

    async checkUser() {
        try {
            await axios.get("/sanctum/csrf-cookie");

            const res = await axios.get("/api/me");
            this.isAdmin.current = res.data.role === "admin";
        } catch (e) {
            console.error("Failed to load user info", e);
        }
    },

    reset() {
        this.isAdmin.current = false;
    }
}

