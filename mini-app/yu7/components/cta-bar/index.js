Component({
  properties: {
    primaryText: { type: String, value: '' },
    secondaryText: { type: String, value: '' },
    primaryDisabled: { type: Boolean, value: false },
    fixed: { type: Boolean, value: true }
  },
  methods: {
    onPrimaryTap() {
      if (this.data.primaryDisabled) return;
      this.triggerEvent('primary');
    },
    onSecondaryTap() {
      this.triggerEvent('secondary');
    }
  }
});
