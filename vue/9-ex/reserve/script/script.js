// ▼子コンポーネント：予約結果の表示
const reservationResult = Vue.component('reservation-result', {
  template: `
    <div v-if="isSubmitted">
      <h3>予約完了！</h3>
      <p>{{ name }} さん</p>
      <ul>
        <li>レストラン：{{ restaurant }}</li>
        <li>予約日：{{ formattedDate }}</li>
      </ul>
    </div>
  `,
  props: {
    name: String,
    restaurant: String,
    date: String,
    isSubmitted: Boolean
  },
  computed: {
    formattedDate() {
      if (!this.date) return '未選択';
      const d = new Date(this.date);
      return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
    }
  }
});

// ▼親要素
new Vue({
  el: '#app',
  data() {
    return {
      userName: '',
      restaurants: ['和食亭', 'イタリアンバル', '中華楼', 'フレンチカフェ'],
      selectedRestaurant: '',
      selectedDate: '',
      isSubmitted: false
    };
  },
  components: {
    'reservation-result': reservationResult
  },
  computed: {
    isFormValid() {
      return this.userName.trim() !== '' && this.selectedRestaurant !== '' && this.selectedDate !== '';
    }
  },
  methods: {
    reserve() {
      if (this.isFormValid) {
        this.isSubmitted = true;
      } else {
        alert('すべての項目を入力してください。');
      }
    }
  }
});
