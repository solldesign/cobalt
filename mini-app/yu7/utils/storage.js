// Safe array-based persistence helpers using wx storage
// API:
//   getArray(key, defaultArr?) -> []
//   setArray(key, arr) -> void
//   append(key, item, { uniqueBy, limit }?) -> Array
// Notes:
// - All operations are sync and wrapped in try/catch to avoid throwing in Mini Program envs

function getArray(key, defaultArr = []) {
  try {
    const val = wx.getStorageSync(key);
    return Array.isArray(val) ? val : Array.isArray(defaultArr) ? defaultArr.slice() : [];
  } catch (e) {
    return Array.isArray(defaultArr) ? defaultArr.slice() : [];
  }
}

function setArray(key, arr) {
  try {
    const safe = Array.isArray(arr) ? arr : [];
    wx.setStorageSync(key, safe);
  } catch (e) {
    // no-op
  }
}

function append(key, item, opts = {}) {
  const { uniqueBy, limit } = opts || {};
  const list = getArray(key, []);

  let next = list.concat([item]);

  if (uniqueBy) {
    if (typeof uniqueBy === 'string') {
      const seen = new Set();
      next = next.filter((it) => {
        const val = it && typeof it === 'object' ? it[uniqueBy] : it;
        if (seen.has(val)) return false;
        seen.add(val);
        return true;
      });
    } else if (typeof uniqueBy === 'function') {
      const seen = new Set();
      next = next.filter((it) => {
        const val = uniqueBy(it);
        if (seen.has(val)) return false;
        seen.add(val);
        return true;
      });
    }
  }

  if (typeof limit === 'number' && limit > 0) {
    // keep the most recent N
    next = next.slice(-limit);
  }

  setArray(key, next);
  return next;
}

module.exports = {
  getArray,
  setArray,
  append
};
