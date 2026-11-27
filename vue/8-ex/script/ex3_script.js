const app = Vue.createApp({});

app.component('my-component', {
    props: {
        userName: {
            type: String,
            default: '不明'
        },
        userAge: {
            type: [Number, String],
            default: '？'
        }
    },
    template: '<p>名前：{{ userName }} 年齢：{{ userAge }}歳</p>'
});

app.mount('#app');
