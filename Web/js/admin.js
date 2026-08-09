/* ========================================
   毛食堂 MAO SHOKUDO - Admin Script
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* ---------- DOM Elements ---------- */
  var tableBody = document.getElementById('reservationTableBody');
  var searchInput = document.getElementById('searchInput');
  var statusFilter = document.getElementById('statusFilter');
  var refreshBtn = document.getElementById('refreshBtn');
  var modal = document.getElementById('detailModal');
  var modalBody = document.getElementById('modalBody');
  var closeModal = document.getElementById('closeModal');
  var modalCloseBtn = document.getElementById('modalCloseBtn');

  /* ---------- State ---------- */
  var allReservations = [];
  var currentFilter = 'all';
  var currentSearch = '';

  /* ---------- Status Mapping ---------- */
  var statusMap = {
    pending: { label: '待處理', class: 'pending' },
    contacted: { label: '已聯繫', class: 'contacted' },
    shipped: { label: '已寄送', class: 'shipped' },
    completed: { label: '已完成', class: 'completed' }
  };

  var petTypeMap = {
    dog: '犬',
    cat: '貓',
    both: '犬貓皆有'
  };

  var flavorMap = {
    chicken: '山野雞肉餐',
    salmon: '海味鮭魚餐',
    beef: '草飼牛肉餐'
  };

  var allergyMap = {
    no: '無',
    yes: '有'
  };

  /* ---------- Initialize ---------- */
  async function init() {
    await fetchReservations();
    bindEvents();
  }

  /* ---------- Fetch Reservations ---------- */
  async function fetchReservations() {
    showLoading(true);
    try {
      console.log('Fetching from Supabase...');
      console.log('Supabase client:', typeof supabaseClient);
      
      var result = await supabaseClient
        .from('trial_reservations')
        .select('*')
        .order('created_at', { ascending: false });

      console.log('Result:', result);

      if (result.error) {
        console.error('Supabase error:', result.error);
        throw result.error;
      }

      allReservations = result.data || [];
      console.log('Data loaded:', allReservations.length, 'records');
      
      updateStats();
      renderTable();
    } catch (err) {
      console.error('Fetch error:', err);
      showToast('載入失敗：' + (err.message || JSON.stringify(err)), 'error');
      tableBody.innerHTML = '<tr class="admin-table__empty"><td colspan="9">載入失敗：' + (err.message || '未知錯誤') + '</td></tr>';
    } finally {
      showLoading(false);
    }
  }

  /* ---------- Update Stats ---------- */
  function updateStats() {
    var total = allReservations.length;
    var pending = allReservations.filter(r => r.status === 'pending').length;
    var contacted = allReservations.filter(r => r.status === 'contacted').length;
    var shipped = allReservations.filter(r => r.status === 'shipped').length;

    document.getElementById('totalCount').textContent = total;
    document.getElementById('pendingCount').textContent = pending;
    document.getElementById('contactedCount').textContent = contacted;
    document.getElementById('shippedCount').textContent = shipped;
  }

  /* ---------- Render Table ---------- */
  function renderTable() {
    var filtered = filterReservations();
    
    if (filtered.length === 0) {
      tableBody.innerHTML = '<tr class="admin-table__empty"><td colspan="9">暫無資料</td></tr>';
      return;
    }

    var html = filtered.map(function (item) {
      var status = statusMap[item.status] || statusMap.pending;
      var date = formatDate(item.created_at);
      var petType = petTypeMap[item.pet_type] || item.pet_type;
      var flavor = flavorMap[item.flavor] || item.flavor;

      return '<tr data-id="' + item.id + '">' +
        '<td>' + date + '</td>' +
        '<td><strong>' + escapeHtml(item.pet_name) + '</strong></td>' +
        '<td>' + petType + '</td>' +
        '<td>' + escapeHtml(item.owner_name) + '</td>' +
        '<td>' + escapeHtml(item.phone) + '</td>' +
        '<td>' + escapeHtml(item.email) + '</td>' +
        '<td>' + flavor + '</td>' +
        '<td>' +
          '<select class="status-select" data-id="' + item.id + '" data-current="' + item.status + '">' +
            '<option value="pending"' + (item.status === 'pending' ? ' selected' : '') + '>待處理</option>' +
            '<option value="contacted"' + (item.status === 'contacted' ? ' selected' : '') + '>已聯繫</option>' +
            '<option value="shipped"' + (item.status === 'shipped' ? ' selected' : '') + '>已寄送</option>' +
            '<option value="completed"' + (item.status === 'completed' ? ' selected' : '') + '>已完成</option>' +
          '</select>' +
        '</td>' +
        '<td>' +
          '<div class="action-btns">' +
            '<button class="action-btn action-btn--view" data-id="' + item.id + '">查看</button>' +
          '</div>' +
        '</td>' +
      '</tr>';
    }).join('');

    tableBody.innerHTML = html;
  }

  /* ---------- Filter Reservations ---------- */
  function filterReservations() {
    return allReservations.filter(function (item) {
      /* Status filter */
      if (currentFilter !== 'all' && item.status !== currentFilter) {
        return false;
      }

      /* Search filter */
      if (currentSearch) {
        var search = currentSearch.toLowerCase();
        var matchName = (item.pet_name || '').toLowerCase().indexOf(search) > -1;
        var matchOwner = (item.owner_name || '').toLowerCase().indexOf(search) > -1;
        var matchPhone = (item.phone || '').toLowerCase().indexOf(search) > -1;
        var matchEmail = (item.email || '').toLowerCase().indexOf(search) > -1;
        
        if (!matchName && !matchOwner && !matchPhone && !matchEmail) {
          return false;
        }
      }

      return true;
    });
  }

  /* ---------- Update Status ---------- */
  async function updateStatus(id, newStatus) {
    try {
      var { error } = await supabaseClient
        .from('trial_reservations')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      /* Update local data */
      var item = allReservations.find(r => r.id === id);
      if (item) {
        item.status = newStatus;
      }

      updateStats();
      showToast('狀態已更新', 'success');
    } catch (err) {
      console.error('Update error:', err);
      showToast('更新失敗：' + err.message, 'error');
      renderTable();
    }
  }

  /* ---------- Show Detail Modal ---------- */
  function showDetail(id) {
    var item = allReservations.find(r => r.id === id);
    if (!item) return;

    var status = statusMap[item.status] || statusMap.pending;
    var petType = petTypeMap[item.pet_type] || item.pet_type;
    var flavor = flavorMap[item.flavor] || item.flavor;
    var allergy = allergyMap[item.allergy] || item.allergy;
    var date = formatDate(item.created_at);

    var html = 
      '<div class="detail-section">' +
        '<h4 class="detail-section__title">毛孩資料</h4>' +
        '<div class="detail-grid">' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">名字</span>' +
            '<span class="detail-item__value">' + escapeHtml(item.pet_name) + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">類型</span>' +
            '<span class="detail-item__value">' + petType + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">年齡</span>' +
            '<span class="detail-item__value">' + (item.pet_age || '未提供') + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">體重</span>' +
            '<span class="detail-item__value">' + (item.pet_weight ? item.pet_weight + ' kg' : '未提供') + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">過敏/特殊需求</span>' +
            '<span class="detail-item__value">' + allergy + '</span>' +
          '</div>' +
          (item.allergy_detail ? 
            '<div class="detail-item detail-item--full">' +
              '<span class="detail-item__label">需求說明</span>' +
              '<span class="detail-item__value">' + escapeHtml(item.allergy_detail) + '</span>' +
            '</div>' : '') +
        '</div>' +
      '</div>' +

      '<div class="detail-section">' +
        '<h4 class="detail-section__title">飼主資料</h4>' +
        '<div class="detail-grid">' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">姓名</span>' +
            '<span class="detail-item__value">' + escapeHtml(item.owner_name) + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">電話</span>' +
            '<span class="detail-item__value">' + escapeHtml(item.phone) + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">電子信箱</span>' +
            '<span class="detail-item__value">' + escapeHtml(item.email) + '</span>' +
          '</div>' +
          '<div class="detail-item detail-item--full">' +
            '<span class="detail-item__label">寄送地址</span>' +
            '<span class="detail-item__value">' + escapeHtml(item.address) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="detail-section">' +
        '<h4 class="detail-section__title">訂單資訊</h4>' +
        '<div class="detail-grid">' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">選擇口味</span>' +
            '<span class="detail-item__value">' + flavor + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">狀態</span>' +
            '<span class="detail-item__value"><span class="status-badge status-badge--' + status.class + '">' + status.label + '</span></span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-item__label">建立時間</span>' +
            '<span class="detail-item__value">' + date + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    modalBody.innerHTML = html;
    modal.classList.add('active');
  }

  /* ---------- Event Bindings ---------- */
  function bindEvents() {
    /* Search */
    searchInput.addEventListener('input', function () {
      currentSearch = this.value;
      renderTable();
    });

    /* Status Filter */
    statusFilter.addEventListener('change', function () {
      currentFilter = this.value;
      renderTable();
    });

    /* Refresh */
    refreshBtn.addEventListener('click', function () {
      fetchReservations();
    });

    /* Table clicks */
    tableBody.addEventListener('click', function (e) {
      var viewBtn = e.target.closest('.action-btn--view');
      if (viewBtn) {
        showDetail(viewBtn.dataset.id);
      }
    });

    /* Status change */
    tableBody.addEventListener('change', function (e) {
      if (e.target.classList.contains('status-select')) {
        var id = e.target.dataset.id;
        var newStatus = e.target.value;
        updateStatus(id, newStatus);
      }
    });

    /* Modal close */
    closeModal.addEventListener('click', closeModalHandler);
    modalCloseBtn.addEventListener('click', closeModalHandler);
    modal.querySelector('.admin-modal__overlay').addEventListener('click', closeModalHandler);

    /* ESC key */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModalHandler();
      }
    });
  }

  /* ---------- Close Modal ---------- */
  function closeModalHandler() {
    modal.classList.remove('active');
  }

  /* ---------- Helpers ---------- */
  function formatDate(dateStr) {
    if (!dateStr) return '-';
    var d = new Date(dateStr);
    var year = d.getFullYear();
    var month = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    var hours = String(d.getHours()).padStart(2, '0');
    var mins = String(d.getMinutes()).padStart(2, '0');
    return year + '/' + month + '/' + day + ' ' + hours + ':' + mins;
  }

  function escapeHtml(str) {
    if (!str) return '';
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function showLoading(show) {
    if (show) {
      tableBody.innerHTML = '<tr class="admin-table__empty loading"><td colspan="9">載入中...</td></tr>';
    }
  }

  function showToast(message, type) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'success');
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(function () { toast.classList.add('show'); }, 10);
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () { toast.remove(); }, 300);
    }, 3000);
  }

  /* ---------- Start ---------- */
  console.log('Admin script loaded');
  init();
});
