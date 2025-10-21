// Shared data and constants for YU7 Mini Program
const overview = require('./overview.json');
const models = require('./models.json');
const options = require('./options.json');
const benefits = require('./benefits.json');
const highlights = require('./highlights.json');
const stores = require('./stores.json');

const RECOMMENDED_CONFIG = overview.recommendedConfig;

function getDefaultStore() {
  return (stores && stores.stores && stores.stores[0]) || null;
}

module.exports = {
  overview,
  models,
  options,
  benefits,
  highlights,
  stores,
  RECOMMENDED_CONFIG,
  getDefaultStore
};
