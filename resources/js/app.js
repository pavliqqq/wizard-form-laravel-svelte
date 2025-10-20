import './bootstrap';

import { createInertiaApp } from '@inertiajs/svelte';
import { mount } from 'svelte';
import Layout from './components/Layout.svelte';

createInertiaApp({
    resolve: name => {
        const pages = import.meta.glob('./components/**/*.svelte', { eager: true })
        let page = pages[`./components/${name}.svelte`]
        return {default: page.default, layout: page.layout || Layout}
    },
    setup({ el, App, props }) {
        mount(App, { target: el, props })
    },
})
