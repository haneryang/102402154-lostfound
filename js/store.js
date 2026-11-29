/**
 * 本地存储层：用 localStorage 持久化信息列表。
 * 首次打开写入示例数据；读取失败（数据损坏等）时回退到示例数据。
 */
const Store = (() => {
  const KEY = 'lostfound_records_v1';

  function loadRecords() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // 数据损坏时忽略，走下方重置逻辑
    }
    const seed = SEED_RECORDS.map(r => Object.assign({}, r));
    saveRecords(seed);
    return seed;
  }

  function saveRecords(records) {
    localStorage.setItem(KEY, JSON.stringify(records));
  }

  function resetRecords() {
    localStorage.removeItem(KEY);
    return loadRecords();
  }

  return { loadRecords, saveRecords, resetRecords };
})();
