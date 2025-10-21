const geo = require('../../utils/geo.js');

Component({
  properties: {
    id: { type: String, value: '' },
    name: { type: String, value: '' },
    city: { type: String, value: '' },
    district: { type: String, value: '' },
    address: { type: String, value: '' },
    phone: { type: String, value: '' },
    hours: { type: String, value: '' },
    coords: { type: Object, value: null },
    enableLocation: { type: Boolean, value: false }
  },
  data: {
    distanceText: ''
  },
  lifetimes: {
    async attached() {
      if (this.data.enableLocation && this.data.coords && this.data.coords.lat && this.data.coords.lng) {
        try {
          const m = await geo.computeDistanceFromUser({ lat: this.data.coords.lat, lng: this.data.coords.lng }, { enable: true, isHighAccuracy: true, timeout: 3000 });
          if (m != null) {
            const km = m / 1000;
            const txt = km >= 1 ? `${km.toFixed(1)} km` : `${Math.round(m)} m`;
            this.setData({ distanceText: txt });
          }
        } catch (e) {}
      }
    }
  },
  methods: {
    onSetRecent() { this.triggerEvent('setrecent', { id: this.data.id }); },
    onCall() {
      try { if (this.data.phone) wx.makePhoneCall({ phoneNumber: this.data.phone }); } catch (e) {}
      this.triggerEvent('call', { phone: this.data.phone });
    },
    onNavigate() {
      try {
        if (this.data.coords) wx.openLocation({ latitude: this.data.coords.lat, longitude: this.data.coords.lng, name: this.data.name, address: this.data.address, scale: 16 });
      } catch (e) {}
      this.triggerEvent('navigate', { coords: this.data.coords });
    }
  }
});
