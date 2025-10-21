// Geolocation and distance utilities
// - Haversine distance calculation (meters/kilometers)
// - Optional user location acquisition using wx.getLocation (default disabled)
//
// getDistanceMeters(lat1, lon1, lat2, lon2)
// getDistanceKm(lat1, lon1, lat2, lon2)
// getUserLocation({ enable=false, type='wgs84', isHighAccuracy=false, timeout=3000 } = {}) -> Promise<{ latitude, longitude } | null>
// computeDistanceFromUser(target, opts) -> Promise<number|null> (meters)

function toRad(d) {
  return (d * Math.PI) / 180;
}

function getDistanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000; // meters
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δφ = toRad(lat2 - lat1);
  const Δλ = toRad(lon2 - lon1);

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function getDistanceKm(lat1, lon1, lat2, lon2) {
  return getDistanceMeters(lat1, lon1, lat2, lon2) / 1000;
}

function getUserLocation(options = {}) {
  const {
    enable = false,
    type = 'wgs84',
    isHighAccuracy = false,
    timeout = 3000
  } = options;

  return new Promise((resolve) => {
    if (!enable) return resolve(null);
    try {
      if (!wx || typeof wx.getLocation !== 'function') return resolve(null);
    } catch (e) {
      return resolve(null);
    }

    let settled = false;
    const done = (val) => { if (!settled) { settled = true; resolve(val); } };

    try {
      wx.getLocation({
        type,
        isHighAccuracy,
        highAccuracyExpireTime: timeout,
        success(res) {
          done({ latitude: res.latitude, longitude: res.longitude });
        },
        fail() { done(null); }
      });

      // Safety timeout
      setTimeout(() => done(null), timeout + 200);
    } catch (e) {
      done(null);
    }
  });
}

async function computeDistanceFromUser(target, options = {}) {
  if (!target || !target.lat || !target.lng) return null;
  const loc = await getUserLocation(options);
  if (!loc) return null;
  return getDistanceMeters(loc.latitude, loc.longitude, target.lat, target.lng);
}

module.exports = {
  getDistanceMeters,
  getDistanceKm,
  getUserLocation,
  computeDistanceFromUser
};
