const constants = require('../../data/constants.js');

function formatCNY(n) {
  const v = Math.max(0, Number(n) || 0);
  const s = String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return '￥' + s;
}

function flattenOptions(options) {
  const arr = [];
  (options.categories || []).forEach((cat) => {
    (cat.items || []).forEach((it) => arr.push(it));
  });
  return arr;
}

Page({
  data: {
    overview: constants.overview,
    model: constants.models.models[0],
    trims: constants.models.models[0].trims,
    selectedTrimId: constants.overview.recommendedConfig.trimId,
    selectedOptions: constants.overview.recommendedConfig.options || [],
    selectedOptionsMap: {},
    hotOptions: flattenOptions(constants.options),
    benefits: constants.benefits,
    highlights: constants.highlights,
    openBenefits: {},

    // Price texts
    basePriceText: '',
    optionsPriceText: '',
    totalPriceText: '',
    selectedTrimName: '',
    selectedOptionsStr: ''
  },

  onLoad() {
    // Ensure defaults
    this.recomputePrices();
  },

  onSelectTrim(e) {
    const id = e.currentTarget.dataset.id;
    if (!id || id === this.data.selectedTrimId) return;
    this.setData({ selectedTrimId: id }, () => this.recomputePrices());
  },

  isSelectedOption(id) {
    return (this.data.selectedOptions || []).indexOf(id) >= 0;
  },

  toggleOption(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    const list = new Set(this.data.selectedOptions || []);
    if (list.has(id)) list.delete(id); else list.add(id);
    this.setData({ selectedOptions: Array.from(list) }, () => this.recomputePrices());
  },

  toggleBenefit(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    const open = Object.assign({}, this.data.openBenefits);
    open[id] = !open[id];
    this.setData({ openBenefits: open });
  },

  recomputePrices() {
    const { trims, selectedTrimId, selectedOptions, model } = this.data;
    const trim = (trims || []).find((t) => t.id === selectedTrimId) || trims[0];
    const base = (trim && trim.msrp) || 0;

    const allOptions = flattenOptions(constants.options);
    const selected = (selectedOptions || []).map((id) => allOptions.find((o) => o.id === id)).filter(Boolean);
    const optSum = selected.reduce((acc, it) => acc + (Number(it.priceValue) || 0), 0);

    const basePriceText = (trim && trim.price) || formatCNY(base);
    const optionsPriceText = optSum ? ('+' + formatCNY(optSum)) : '￥0';
    const totalPriceText = formatCNY(base + optSum);

    const map = {};
    (selectedOptions || []).forEach((id) => { map[id] = true; });

    this.setData({
      basePriceText,
      optionsPriceText,
      totalPriceText,
      selectedTrimName: (trim && trim.name) || (model && model.name) || '',
      selectedOptionsMap: map,
      selectedOptionsStr: (selectedOptions || []).join(',')
    });
  },

  onJump(e) {
    const target = e.currentTarget.dataset.target;
    if (!target) return;
    wx.pageScrollTo({ selector: target, duration: 250 });
  },

  buildQuery() {
    const { model, selectedTrimId, selectedOptions } = this.data;
    const q = `model=${encodeURIComponent(model.id)}&trim=${encodeURIComponent(selectedTrimId)}&opts=${encodeURIComponent((selectedOptions || []).join(','))}`;
    return q;
  },

  goBooking() {
    wx.navigateTo({ url: `/pages/booking/index?${this.buildQuery()}` });
  },

  goOrder() {
    wx.navigateTo({ url: `/pages/order/index?${this.buildQuery()}` });
  }
});
