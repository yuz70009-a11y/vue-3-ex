Vue.createApp({
  data() {
    return {
      myData: [1, 2, 3, 4, 5, 6]
    };
  },
  methods: {
    evenData() {
      this.myData = this.myData.filter(value => value % 2 === 0);
    }
  }
}).mount('#app');
