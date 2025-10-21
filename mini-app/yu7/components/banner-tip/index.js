Component({
  properties: {
    text: { type: String, value: '' },
    type: { type: String, value: 'info' }, // info | success | warning | danger
    closable: { type: Boolean, value: true },
    show: { type: Boolean, value: true }
  },
  data: { visible: true },
  observers: {
    'show': function (val) {
      this.setData({ visible: !!val });
    }
  },
  lifetimes: {
    attached() {
      this.setData({ visible: !!this.data.show });
    }
  },
  methods: {
    onClose() {
      this.setData({ visible: false });
      this.triggerEvent('close');
    }
  }
});
