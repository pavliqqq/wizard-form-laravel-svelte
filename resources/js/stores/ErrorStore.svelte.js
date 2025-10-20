import {PersistedState} from 'runed'

export const errorStore = {
    errors: new PersistedState('errors', {}),

    clearError(errorKey) {
        const newErrors = {...this.errors.current};
        delete newErrors[errorKey];

        this.errors.current = newErrors;
    },

    clearErrors() {
        this.errors.current = {};
    },

    showErrors(newErrors) {
        this.clearErrors();
        for (const [key, message] of Object.entries(newErrors)) {
            this.errors.current[key] = message[0];
        }
    },
}

