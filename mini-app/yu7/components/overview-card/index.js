Component({
  properties: {
    brandName: { type: String, value: '' },
    tagline: { type: String, value: '' },
    hero: { type: String, value: '' },
    ctaPrimary: { type: String, value: '' },
    ctaSecondary: { type: String, value: '' }
  },
  methods: {
    onPrimaryTap() { this.triggerEvent('primary'); },
    onSecondaryTap() { this.triggerEvent('secondary'); }
  }
});
