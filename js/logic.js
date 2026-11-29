/**
 * 纯逻辑函数层：不依赖 DOM 和浏览器存储，便于单独进行单元测试。
 * 页面渲染（app.js）和测试用例（tests.js）都复用这里的函数。
 */
const LostFound = (() => {
  // 状态约定：寻物 → 寻回中 / 已归还；招领 → 待认领 / 已认领
  const STATUS = {
    LOST_OPEN: '寻回中',
    LOST_DONE: '已归还',
    FOUND_OPEN: '待认领',
    FOUND_DONE: '已认领'
  };

  /** 按类型筛选：全部 / 寻物 / 招领 */
  function filterByType(records, type) {
    if (!type || type === '全部') return records.slice();
    return records.filter(r => r.type === type);
  }

  /** 关键词搜索：匹配物品名称、类别、地点、描述，忽略大小写与首尾空格 */
  function searchRecords(records, keyword) {
    const kw = (keyword || '').trim().toLowerCase();
    if (!kw) return records.slice();
    return records.filter(r =>
      [r.name, r.category, r.location, r.desc]
        .some(f => (f || '').toLowerCase().includes(kw))
    );
  }

  /** 某类信息完成后的终态状态 */
  function terminalStatus(type) {
    return type === '寻物' ? STATUS.LOST_DONE : STATUS.FOUND_DONE;
  }

  /** 是否仍处于开放状态（可继续联系 / 待处理） */
  function isOpen(status) {
    return status === STATUS.LOST_OPEN || status === STATUS.FOUND_OPEN;
  }

  /** 返回标记为完成后的新记录（不修改原对象） */
  function finishRecord(record) {
    return Object.assign({}, record, { status: terminalStatus(record.type) });
  }

  /** 发布表单校验：返回是否通过及各字段错误信息 */
  function validatePublish(form) {
    const errors = {};
    if (!form.name || !form.name.trim()) errors.name = '请填写物品名称';
    if (!form.location || !form.location.trim()) errors.location = '请填写地点';
    if (!form.contact || !form.contact.trim()) errors.contact = '请填写联系方式';
    return { valid: Object.keys(errors).length === 0, errors };
  }

  /** 计算下一条记录的自增 id */
  function nextId(records) {
    return records.reduce((max, r) => Math.max(max, r.id), 0) + 1;
  }

  return {
    STATUS,
    filterByType,
    searchRecords,
    terminalStatus,
    isOpen,
    finishRecord,
    validatePublish,
    nextId
  };
})();
