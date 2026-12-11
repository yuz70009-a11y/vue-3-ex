const  myData =  Vue.component('my-data', {
    template: `<div class="card-content">
      <header class="card-header">
    <p class="card-header-title">
      {{data.title}}
    </p>
  </header>
    <div class="content has-background-primary-light">得意分野：{{data.strengths}}</div>
    <div class="content">説明：{{data.description}}</div>
    </div>`,
    props: {
      data: Object
    }
})

new Vue({ 
    el: '#app',
    data() {
      return {
        dataArray: [],
        errorFlag: false
      }
    },
    components: {
        'my-data': myData
    },
    methods: {
      async loadData() {
        try {
          const response = await axios.get("https://weblike-sunny-obi-8447.ssl-lolipop.jp/webAPI/programs/")
          this.dataArray = response.data    // 取得したテーブルのデータを配列dataArrayへ代入
        } catch (error) {
          this.errorFlag = true;
        }
      }
    }
});
