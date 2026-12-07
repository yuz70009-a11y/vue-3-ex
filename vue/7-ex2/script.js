// CHAPTER 6・7 復習課題：Todoアプリ
// Vue の Options API を使い、データと3つのメソッドを定義する。
const app = Vue.createApp({
  data() {
    return {
      todos: [],
      text: ''
    };
  },
  methods: {
    // 入力された Todo を追加し、入力欄を空にする。
    addTodo() {
      const todoText = this.text.trim();
      if (todoText === '') {
        return;
      }

      // 配列内で重複しない id を作る。
      const id = this.todos.reduce((maxId, todo) => Math.max(maxId, todo.id), 0) + 1;
      this.todos.push({
        id: id,
        text: todoText,
        isDone: false
      });
      this.resetText();
    },

    // id が一致する Todo だけを削除する。
    deleteTodo(id) {
      this.todos = this.todos.filter(todo => todo.id !== id);
    },

    // v-model によって、入力欄も同時に空になる。
    resetText() {
      this.text = '';
    }
  }
}).mount('#app');
