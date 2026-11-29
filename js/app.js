/**
 * 页面渲染与交互层：基于 hash 路由切换视图，调用 logic.js 的纯函数和 store.js 的持久化。
 */
(function () {
  const $app = document.getElementById('app');

  let records = Store.loadRecords();
  let homeFilter = '全部';
  let keyword = '';
  let contactRevealed = {};

  function persist() { Store.saveRecords(records); }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 1600);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function badgeClass(type) { return type === '寻物' ? 'lost' : 'found'; }

  function cardHtml(r) {
    const open = LostFound.isOpen(r.status);
    return `<div class="card" onclick="go('#/detail/${r.id}')">
      <div class="row1">
        <span class="badge ${badgeClass(r.type)}">${r.type}</span>
        <span class="status ${open ? 'open' : ''}">${r.status}</span>
      </div>
      <div class="title">${esc(r.name)}</div>
      <div class="meta">📍 ${esc(r.location)}　·　🕐 ${esc(r.time)}</div>
    </div>`;
  }

  /* ===== 视图：首页 ===== */
  function viewHome() {
    const list = LostFound.filterByType(records, homeFilter);
    $app.innerHTML = `
      <div class="topbar">
        <h1>校园失物招领</h1>
        <p>集中发布与查看寻物、招领信息</p>
      </div>
      <div class="search-entry" onclick="go('#/search')">🔍 搜索物品名称、地点或类别…</div>
      <div class="tabs">
        ${['全部', '寻物', '招领'].map(t =>
          `<div class="tab ${homeFilter === t ? 'active' : ''}" onclick="setFilter('${t}')">${t}</div>`).join('')}
      </div>
      <div class="list">
        ${list.length ? list.map(cardHtml).join('') : '<div class="empty">暂无相关信息</div>'}
      </div>
      ${navHtml('home')}`;
  }

  /* ===== 视图：搜索 ===== */
  function viewSearch() {
    const list = LostFound.searchRecords(records, keyword);
    $app.innerHTML = `
      <div class="topbar">
        <span class="back" onclick="go('#/home')">‹ 返回</span>
        <h1>搜索物品</h1>
      </div>
      <div class="form">
        <div class="field">
          <input id="kw" placeholder="输入关键词，如：校园卡 / 水杯 / 图书馆" value="${esc(keyword)}">
        </div>
        <button class="btn" onclick="doSearch()">搜索</button>
        <div style="height:14px"></div>
        ${list.length ? list.map(cardHtml).join('') : '<div class="empty">未找到相关物品，换个关键词试试</div>'}
      </div>`;
  }

  /* ===== 视图：发布 ===== */
  function viewPublish() {
    $app.innerHTML = `
      <div class="topbar"><h1>发布信息</h1><p>寻物启事 / 招领启事</p></div>
      <div class="form">
        <div class="field">
          <label>信息类型</label>
          <div class="type-radio">
            <label><input type="radio" name="ptype" value="寻物" checked> 寻物启事</label>
            <label><input type="radio" name="ptype" value="招领"> 招领启事</label>
          </div>
        </div>
        <div class="field"><label>物品名称 <span class="req">*</span></label><input id="f_name" placeholder="如：黑色校园卡 / 透明雨伞"></div>
        <div class="field"><label>物品类别</label>
          <select id="f_category">
            <option>校园卡</option><option>钥匙</option><option>水杯</option><option>雨伞</option>
            <option>耳机</option><option>书籍</option><option>其他</option>
          </select>
        </div>
        <div class="field"><label>地点 <span class="req">*</span></label><input id="f_location" placeholder="如：第三教学楼 2 楼走廊"></div>
        <div class="field"><label>时间</label><input id="f_time" placeholder="如：11-29 10:30"></div>
        <div class="field"><label>物品描述</label><textarea id="f_desc" placeholder="物品特征、颜色、品牌、遗落或拾获经过…"></textarea></div>
        <div class="field"><label>联系方式 <span class="req">*</span></label><input id="f_contact" placeholder="微信号 / 手机号"></div>
        <div class="field"><div class="upload-box">📷 点击上传图片（原型占位，本期不实现）</div></div>
        <button class="btn" onclick="doPublish()">发布</button>
      </div>`;
  }

  /* ===== 视图：发布成功 ===== */
  function viewSuccess() {
    $app.innerHTML = `
      <div class="success">
        <div class="check">✓</div>
        <h2>发布成功</h2>
        <p>信息已提交，其他同学可在首页浏览或搜索到它。</p>
        <button class="btn" onclick="go('#/mine')">查看我的发布</button>
        <button class="btn secondary" onclick="go('#/home')">返回首页</button>
      </div>`;
  }

  /* ===== 视图：详情 ===== */
  function viewDetail(id) {
    const r = records.find(x => x.id === Number(id));
    if (!r) { $app.innerHTML = '<div class="empty">信息不存在</div>'; return; }
    const revealed = contactRevealed[r.id];
    const open = LostFound.isOpen(r.status);
    $app.innerHTML = `
      <div class="topbar"><span class="back" onclick="go('#/home')">‹ 返回</span><h1>物品详情</h1></div>
      <div class="detail">
        <div class="block">
          <div class="row1" style="display:flex;gap:8px;margin-bottom:10px">
            <span class="badge ${badgeClass(r.type)}">${r.type}</span>
            <span class="status ${open ? 'open' : ''}">${r.status}</span>
          </div>
          <p style="font-size:17px;font-weight:700">${esc(r.name)}</p>
        </div>
        <div class="block">
          <h3>基本信息</h3>
          <p>类别：${esc(r.category)}<br>地点：${esc(r.location)}<br>时间：${esc(r.time)}</p>
        </div>
        <div class="block">
          <h3>物品描述</h3>
          <p>${esc(r.desc)}</p>
        </div>
        <div class="block">
          <h3>联系方式</h3>
          ${revealed ? `<p>${esc(r.contact)}</p>` : '<p class="contact-hidden">联系方式仅在联系发布者时展示</p>'}
        </div>
        ${!revealed ? '<button class="btn" onclick="revealContact(' + r.id + ')">联系发布者</button>' : ''}
        ${r.mine ? `
          <div style="height:12px"></div>
          <button class="btn ${open ? 'secondary' : 'ghost'}" ${open ? '' : 'disabled'}
            onclick="finishRecord(${r.id})">${r.type === '招领' ? '标记为已认领' : '标记为已归还'}</button>` : ''}
      </div>`;
  }

  /* ===== 视图：我的发布 ===== */
  function viewMine() {
    const list = records.filter(r => r.mine);
    $app.innerHTML = `
      <div class="topbar"><h1>我的发布</h1></div>
      <div class="list">
        ${list.length ? list.map(cardHtml).join('') : '<div class="empty">你还没有发布信息</div>'}
      </div>
      ${navHtml('mine')}`;
  }

  function navHtml(active) {
    return `<div class="nav">
      <a class="${active === 'home' ? 'active' : ''}" onclick="go('#/home')"><span class="ico">🏠</span>首页</a>
      <a class="${active === 'publish' ? 'active' : ''}" onclick="go('#/publish')"><span class="ico">➕</span>发布</a>
      <a class="${active === 'mine' ? 'active' : ''}" onclick="go('#/mine')"><span class="ico">👤</span>我的</a>
    </div>`;
  }

  /* ===== 交互动作（挂到全局供 onclick 调用） ===== */
  window.go = function (hash) { location.hash = hash; };

  window.setFilter = function (t) { homeFilter = t; render(); };

  window.doSearch = function () {
    keyword = document.getElementById('kw').value;
    render();
  };

  window.doPublish = function () {
    const type = document.querySelector('input[name="ptype"]:checked').value;
    const form = {
      name: document.getElementById('f_name').value,
      location: document.getElementById('f_location').value,
      contact: document.getElementById('f_contact').value
    };
    const check = LostFound.validatePublish(form);
    if (!check.valid) {
      toast(check.errors.name || check.errors.location || check.errors.contact);
      return;
    }
    const record = {
      id: LostFound.nextId(records),
      type,
      name: form.name.trim(),
      category: document.getElementById('f_category').value,
      location: form.location.trim(),
      time: document.getElementById('f_time').value.trim() || '刚刚',
      desc: document.getElementById('f_desc').value.trim() || '（暂无描述）',
      contact: form.contact.trim(),
      status: type === '招领' ? LostFound.STATUS.FOUND_OPEN : LostFound.STATUS.LOST_OPEN,
      mine: true
    };
    records.unshift(record);
    persist();
    location.hash = '#/success';
  };

  window.revealContact = function (id) { contactRevealed[id] = true; render(); };

  window.finishRecord = function (id) {
    const idx = records.findIndex(x => x.id === id);
    if (idx < 0) return;
    records[idx] = LostFound.finishRecord(records[idx]);
    persist();
    toast('状态已更新');
    render();
  };

  /* ===== 路由 ===== */
  function render() {
    const hash = location.hash || '#/home';
    const parts = hash.replace('#/', '').split('/');
    const view = parts[0];
    if (view === 'search') viewSearch();
    else if (view === 'publish') viewPublish();
    else if (view === 'success') viewSuccess();
    else if (view === 'detail') viewDetail(parts[1]);
    else if (view === 'mine') viewMine();
    else viewHome();
  }

  window.addEventListener('hashchange', render);
  render();
})();
