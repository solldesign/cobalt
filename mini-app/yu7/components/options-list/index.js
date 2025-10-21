Component({
  properties: {
    items: { type: Array, value: [] },
    multiSelect: { type: Boolean, value: true }
  },
  methods: {
    onToggle(e) {
      const idx = e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.index : -1;
      if (idx < 0) return;
      const items = (this.data.items || []).map((it, i) => {
        if (i !== idx) return this.data.multiSelect ? it : { ...it, selected: false };
        return { ...it, selected: !it.selected };
      });
      this.setData({ items });
      const selected = items.filter((it) => it.selected).map((it) => it.id);
      this.triggerEvent('change', { items, selected });
    }
  }
});
