const fmt = require('../../utils/format.js');

Component({
  properties: {
    title: { type: String, value: '' },
    subtitle: { type: String, value: '' },
    price: { type: null, value: '' },
    selected: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false }
  },
  data: {
    displayPrice: ''
  },
  observers: {
    'price': function (p) {
      this.setData({ displayPrice: fmt.formatPrice(p) });
    }
  },
  lifetimes: {
    attached() {
      this.setData({ displayPrice: fmt.formatPrice(this.data.price) });
    }
  },
  methods: {
    onTap() {
      if (this.data.disabled) return;
      this.triggerEvent('select', { selected: !this.data.selected });
    }
  }
});
