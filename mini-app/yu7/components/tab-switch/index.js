Component({
  properties: {
    tabs: { type: Array, value: [] },
    activeIndex: { type: Number, value: 0 }
  },
  methods: {
    onTap(e) {
      const idx = e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.index : 0;
      if (typeof idx !== 'number') return;
      this.setData({ activeIndex: idx });
      const tab = (this.data.tabs || [])[idx] || null;
      this.triggerEvent('change', { index: idx, tab, id: tab ? (tab.id || tab.value || idx) : idx });
    }
  }
});
