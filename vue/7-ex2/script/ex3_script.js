Vue.createApp({
  data() {
    return {
      myArray: ['1つ目', '2つ目', '3つ目', '4つ目', '5つ目', '6つ目']
    };
  },
  methods: {
    addLast() {
      this.myArray.push('[末尾に追加]');
    },
    addObj(index) {
      this.myArray.splice(index, 0, '[4に追加]');
    },
    changeObj(index) {
      this.myArray.splice(index, 1, '[1を変更]');
    },
    deleteObj(index) {
      this.myArray.splice(index, 1);
    }
  }
}).mount('#app');
