class SimpleCache {
  constructor(namespace) {
    this.namespace = namespace;
    this.cache = new Map();
    this.DEFAULT_TTL = 3600;
  }

  _buildKey(key) {
    return `${this.namespace}:${key}`;
  }

  /**
   * 
   * @param {string} key: cache key
   * @param {any} value: value to be cached
   * @param {number|null} ttl: Time To Live in seconds 
   */
  set(key, value, ttl = this.DEFAULT_TTL) {
    const fullKey = this._buildKey(key);
    let timeout = null;
    
    if (ttl !== null) {
      timeout = Date.now() + ttl * 1000;
    }

    this.cache.set(fullKey, { value, timeout });
  }

  get(key) {
    const fullKey = this._buildKey(key);
    const cached = this.cache.get(fullKey);

    if (!cached) {
      return null;
    }
    
    if (cached.timeout && cached.timeout < Date.now()) {
      this.cache.delete(fullKey);
      return null;
    }

    return cached.value;
    
  }

  del(key) {
    const fullKey = this._buildKey(key);
    this.cache.delete(fullKey);
  }

  has(key) {
    return !!(this.get(key) !== null);
  }

  clear() {
    this.cache.clear();
  }
}

module.exports = SimpleCache;