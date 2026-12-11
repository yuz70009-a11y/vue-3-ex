new Vue({
    el: '#app',
    data () {
        return {
          resultText: '',
          player: '',
          bot: '',
          pon: false,
          shapes: [
            { label: 'グー', key: 0, state: false },
            { label: 'チョキ', key: 1, state: false },
            { label: 'パー', key: 2, state: false }
          ]
        }
    },
    methods: {
        select (key) {
          this.pon = true;
          this.player = key;
          this.result();
        },
        result () {
          this.bot = Math.floor(Math.random() * 3);
          switch ((this.player - this.bot + 3) % 3) {
            case 0:
              this.resultText = '引き分けっ';
              break;
            case 1:
              this.resultText = 'あなたの負け…';
              break;
            case 2:
              this.resultText = 'あなたの勝ち！';
              break;
          }
        },
        retry () {
          this.resultText = '';
          this.player = '';
          this.bot = '';
          this.pon = false;
          this.shapes = [
            { label: 'グー', key: 0, state: false },
            { label: 'チョキ', key: 1, state: false },
            { label: 'パー', key: 2, state: false }
          ];
        }
      }
    }
);