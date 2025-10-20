import {PersistedState} from 'runed'

export const formStore = {
    isFormReady: new PersistedState('isFormReady', false),
    countries: new PersistedState('countries', []),

    async getCountries() {
        if(this.countries.current.length) return;
        try {
            const res = await axios.get("api/countries");
            if(res) {
                this.countries.current = res.data.countries;
            }
            if (this.countries.current && this.countries.current.length) {
                this.isFormReady.current = true;
            }
        } catch (e) {
            console.error("Failed to load countries", e);
        }
    },
}

