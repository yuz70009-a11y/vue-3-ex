Vue.createApp({
  data() {
    return {
      findWord: '',
      items: ['桃太郎', '浦島太郎', '金太郎', 'かちかち山', 'かぐや姫']
    };
  },
  computed: {
    findItems() {
      if (this.findWord) {
        return this.items.filter(item => item.indexOf(this.findWord) > -1);
      } else {
        return this.items;
      }
    }
  }
}).mount('#app');
