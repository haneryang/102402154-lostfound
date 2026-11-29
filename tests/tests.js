/**
 * 简易单元测试框架 + 测试用例。
 * 不依赖第三方测试库：自定义断言与结果汇总，浏览器打开 tests.html 即可运行。
 * 被测对象为 js/logic.js 中的纯函数（筛选、搜索、状态流转、表单校验、id 生成）。
 */
(function () {
  const cases = [];
  const results = [];
  let pass = 0;
  let fail = 0;

  function test(name, fn) { cases.push({ name, fn }); }

  function assert(cond, msg) {
    if (!cond) throw new Error(msg || '断言失败');
  }

  function assertEq(actual, expected, msg) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      throw new Error((msg ? msg + '：' : '') +
        `期望 ${JSON.stringify(expected)}，实际 ${JSON.stringify(actual)}`);
    }
  }

  // 隔离用的测试数据（不依赖 localStorage 中的示例数据）
  const fixture = [
    { id: 1, type: '寻物', name: '黑色雨伞', category: '雨伞', location: '食堂', desc: '长柄伞', status: '寻回中', mine: false },
    { id: 2, type: '招领', name: '校园卡一张', category: '校园卡', location: '图书馆', desc: '带挂绳', status: '待认领', mine: false },
    { id: 3, type: '寻物', name: '蓝色水杯', category: '水杯', location: '教学楼', desc: '保温杯', status: '已归还', mine: true }
  ];

  /* 1. 类型筛选：只返回招领记录 */
  test('按类型筛选「招领」', function () {
    const list = LostFound.filterByType(fixture, '招领');
    assertEq(list.map(r => r.id), [2], '应只保留 id=2 的招领记录');
  });

  /* 2. 类型筛选：全部不做过滤 */
  test('类型为「全部」时返回全部记录', function () {
    assertEq(LostFound.filterByType(fixture, '全部').length, 3);
  });

  /* 3. 关键词搜索：匹配物品名称 */
  test('关键词搜索匹配物品名称', function () {
    const list = LostFound.searchRecords(fixture, '雨伞');
    assertEq(list.map(r => r.id), [1]);
  });

  /* 4. 关键词搜索：匹配地点 */
  test('关键词搜索匹配地点', function () {
    const list = LostFound.searchRecords(fixture, '图书馆');
    assertEq(list.map(r => r.id), [2]);
  });

  /* 5. 关键词搜索：无匹配返回空数组 */
  test('无匹配关键词返回空数组', function () {
    assertEq(LostFound.searchRecords(fixture, '耳机'), []);
  });

  /* 6. 空关键词：返回全部 */
  test('空关键词返回全部记录', function () {
    assertEq(LostFound.searchRecords(fixture, '').length, 3);
  });

  /* 7. 终态状态：按类型给出完成状态 */
  test('终态状态映射正确', function () {
    assertEq(LostFound.terminalStatus('寻物'), '已归还');
    assertEq(LostFound.terminalStatus('招领'), '已认领');
  });

  /* 8. 完成记录：状态流转且不修改原对象 */
  test('标记完成后状态流转，原对象不变', function () {
    const done = LostFound.finishRecord(fixture[0]);
    assertEq(done.status, '已归还');
    assertEq(fixture[0].status, '寻回中', '原记录不应被修改');
  });

  /* 9. 表单校验：缺必填字段时报错 */
  test('表单缺必填字段校验不通过', function () {
    const check = LostFound.validatePublish({ name: '', location: '', contact: '' });
    assertEq(check.valid, false);
    assert(check.errors.name && check.errors.location && check.errors.contact, '三个必填字段都应有错误提示');
  });

  /* 10. 表单校验：完整表单通过 */
  test('完整表单校验通过', function () {
    const check = LostFound.validatePublish({ name: '雨伞', location: '食堂', contact: 'wx_123' });
    assertEq(check.valid, true);
  });

  /* 11. 自增 id：在最大 id 上加一 */
  test('nextId 在最大 id 上 +1', function () {
    assertEq(LostFound.nextId(fixture), 4);
  });

  /* 12. 开放状态判断 */
  test('isOpen 正确区分开放与终态', function () {
    assert(LostFound.isOpen('寻回中') && LostFound.isOpen('待认领'), '开放状态应为 true');
    assert(!LostFound.isOpen('已归还') && !LostFound.isOpen('已认领'), '终态应为 false');
  });

  /* ===== 运行并渲染结果 ===== */
  function run() {
    cases.forEach(c => {
      try {
        c.fn();
        results.push({ name: c.name, ok: true });
        pass++;
      } catch (e) {
        results.push({ name: c.name, ok: false, msg: e.message });
        fail++;
      }
    });

    const summary = document.getElementById('summary');
    summary.textContent = `通过 ${pass} / 共 ${cases.length} 个用例`;
    summary.className = fail === 0 ? 'pass' : 'fail';

    const ul = document.getElementById('results');
    results.forEach(r => {
      const li = document.createElement('li');
      li.className = r.ok ? 'ok' : 'bad';
      li.innerHTML = (r.ok ? '✓ ' : '✗ ') + r.name +
        (r.msg ? `<span class="msg">${r.msg}</span>` : '');
      ul.appendChild(li);
    });
  }

  run();
})();
