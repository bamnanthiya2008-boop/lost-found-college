(function () {
  'use strict';

  const config = window.SUPABASE_CONFIG || {};
  const hasSupabase = Boolean(config.url && config.anonKey && window.supabase);
  const client = hasSupabase ? window.supabase.createClient(config.url, config.anonKey) : null;

  function saveOffline(type, payload) {
    const key = 'pendingSupabaseReports';
    const records = JSON.parse(localStorage.getItem(key) || '[]');
    records.push({ type, payload, createdAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(records));
  }

  async function insert(table, payload) {
    if (!client) {
      saveOffline(table, payload);
      return { offline: true };
    }
    const { data, error } = await client.from(table).insert(payload).select().single();
    if (error) throw error;
    return { data, offline: false };
  }

  function value(form, id) {
    const field = form.querySelector('#' + id);
    return field ? field.value.trim() : '';
  }

  function attach(formId, table, payloadFactory) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const button = form.querySelector('[type="submit"]');
      if (button) button.disabled = true;
      try {
        await insert(table, payloadFactory(form));
        form.dispatchEvent(new CustomEvent('supabase:saved', { bubbles: true }));
      } catch (error) {
        console.error('Supabase save failed', error);
        form.dispatchEvent(new CustomEvent('supabase:error', { bubbles: true, detail: error }));
      } finally {
        if (button) button.disabled = false;
      }
    }, true);
  }

  attach('quickReportForm', 'lost_reports', function (form) {
    return {
      item_type: value(form, 'item-type'),
      lost_location: value(form, 'item-location'),
      lost_at: value(form, 'item-time') || null,
      contact_name: value(form, 'contact-name'),
      contact_identifier: value(form, 'contact-id'),
      contact_phone: value(form, 'contact-phone'),
      status: 'pending'
    };
  });

  attach('found-item-form', 'found_reports', function (form) {
    return {
      item_name: value(form, 'item-name'),
      found_location: value(form, 'item-location'),
      finder_name: value(form, 'finder-name'),
      finder_contact: value(form, 'finder-contact'),
      status: 'pending'
    };
  });

  attach('claim-form', 'claims', function (form) {
    return {
      report_id: 'REC-241108',
      claimant_name: value(form, 'name'),
      student_id: value(form, 'student-id'),
      contact: value(form, 'contact'),
      identifying_details: value(form, 'details'),
      status: 'pending'
    };
  });

  document.addEventListener('supabase:saved', function (event) {
    const form = event.target;
    const notice = form.querySelector('[role="status"]') || document.querySelector('#successNotice');
    if (notice) {
      notice.textContent = hasSupabase
        ? 'บันทึกข้อมูลเรียบร้อยแล้ว ผู้ดูแลจะตรวจสอบรายการให้'
        : 'บันทึกข้อมูลไว้ในเครื่องแล้ว กรุณาตั้งค่า Supabase ก่อนใช้งานจริง';
      notice.classList.remove('hidden');
    }
  });

  document.addEventListener('supabase:error', function () {
    alert('ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
  });
}());
