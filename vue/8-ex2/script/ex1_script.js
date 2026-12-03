const mySubject = Vue.component('my-subject', {
  template: '<p>{{ subjectIndex + 1 }}番目の教科：{{ subjectName }}</p>',
  props: {
    subjectName: {
      type: String,
      default: '未設定'
    },
    subjectIndex: {
      type: Number,
      default: 0
    }
  }
});

new Vue({
  el: '#app',
  data() {
    return {
      subjects: ['国語', '数学', '英語', '理科', '社会']
    }
  },
  components: {
    'my-subject': mySubject
  }
});
