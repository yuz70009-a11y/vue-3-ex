const app = Vue.createApp({});

app.component('my-component', {
    data() {
        return {
            count: 0
        };
    },
    methods: {
        increment() {
            this.count++;
        }
    },
    template: '<p><button @click="increment">+1</button>{{ count }}</p>'
});

app.mount('#app');
