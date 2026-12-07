const fmt = n => '৳ ' + Number(n).toLocaleString('bn-BD');
window.v2HasCustomQty = false;

function calc() {
  let q = 0, sub = 0;
  document.querySelectorAll('#varList .var-row').forEach(r => {
    const v = parseInt(r.querySelector('.q-v').textContent, 10);
    r.classList.toggle('active', v > 0);
    q += v;
    sub += v * parseInt(r.dataset.price, 10);
  });
  const disc = q >= 2 ? 200 : 0;
  const del = q > 0 ? parseInt(document.querySelector('input[name="del"]:checked').value, 10) : 0;
  const tot = Math.max(0, sub - disc + del);
  document.getElementById('sQty').textContent = q.toLocaleString('bn-BD');
  document.getElementById('sSub').textContent = fmt(sub);
  document.getElementById('sDiscRow').style.display = disc ? 'flex' : 'none';
  document.getElementById('sDel').textContent = fmt(del);
  document.getElementById('sTot').textContent = fmt(tot);
  document.getElementById('sBtn').textContent = `অর্ডার কনফার্ম করুন — ${fmt(tot)}`;

  const stickyPrice = document.getElementById('v2StickyPrice');
  if (stickyPrice) stickyPrice.textContent = q > 0 ? fmt(tot) : '৳ ২,২০০';

  const nudgeEl = document.getElementById('comboNudge');
  if (nudgeEl) {
    if (q >= 2) {
      nudgeEl.className = 'combo-nudge applied';
      nudgeEl.textContent = '🎉 অভিনন্দন! ২+ জ্যাকেট নেওয়ায় ৳ ২০০ কম্বো ডিসকাউন্ট অ্যাপ্লাই হয়েছে!';
    } else if (q === 1) {
      nudgeEl.className = 'combo-nudge';
      nudgeEl.textContent = '🔥 আর মাত্র ১টি জ্যাকেট যোগ করলেই পাচ্ছেন ৳ ২০০ কম্বো ডিসকাউন্ট!';
    } else {
      nudgeEl.className = 'combo-nudge';
      nudgeEl.textContent = 'কম্বো অফার: ২+ জ্যাকেট একসাথে নিলেই ৳ ২০০ ডিসকাউন্ট!';
    }
  }
}

// Flip / Reverse & Model View toggle on the 3 product cards
document.querySelectorAll('#productCards .p-card').forEach(card => {
  const img = card.querySelector('img');
  const badge = card.querySelector('.p-view-badge');
  const flipBtn = card.querySelector('.flip-btn');
  const modelBtn = card.querySelector('.model-btn');
  const titleText = card.querySelector('h3')?.textContent || '';
  let mode = 'front';

  function applyCardView(nextMode) {
    mode = nextMode;
    if (mode === 'alt') {
      img.src = img.dataset.alt;
      flipBtn?.classList.add('is-active');
      modelBtn?.classList.remove('is-active');
      if (badge) badge.textContent = titleText.includes('White') ? 'Full Back View' : 'Reverse Black Side';
    } else if (mode === 'model') {
      img.src = img.dataset.model;
      modelBtn?.classList.add('is-active');
      flipBtn?.classList.remove('is-active');
      if (badge) badge.textContent = 'Model View';
    } else {
      img.src = img.dataset.front;
      flipBtn?.classList.remove('is-active');
      modelBtn?.classList.remove('is-active');
      if (badge) badge.textContent = '3D Front View';
    }
  }

  if (flipBtn) {
    flipBtn.addEventListener('click', () => applyCardView(mode === 'alt' ? 'front' : 'alt'));
  }
  if (modelBtn && img.dataset.model) {
    modelBtn.addEventListener('click', () => applyCardView(mode === 'model' ? 'front' : 'model'));
  }
});

// Select product from card -> switch exclusive when untouched default, else ensure included
document.querySelectorAll('.select-prod').forEach(link => {
  link.addEventListener('click', () => {
    const id = link.dataset.id;
    let pickedName = id;
    document.querySelectorAll('#varList .var-row').forEach(r => {
      const v = r.querySelector('.q-v');
      if (r.dataset.id === id) pickedName = r.querySelector('.vr-info strong')?.textContent?.trim() || id;
      if (!window.v2HasCustomQty) {
        v.textContent = r.dataset.id === id ? '1' : '0';
      } else if (r.dataset.id === id && parseInt(v.textContent, 10) === 0) {
        v.textContent = '1';
      }
    });
    calc();
    if (typeof window.syncV2SummaryExternal === 'function') window.syncV2SummaryExternal();
    document.getElementById('variantErr')?.classList.remove('show');
    if (typeof window.showV2PickToast === 'function') {
      window.showV2PickToast(`✓ ${pickedName} সিলেক্ট করা হয়েছে`);
    }
  });
});

const BD = {
  "ঢাকা": ["ঢাকা", "গাজীপুর", "নারায়ণগঞ্জ", "টাঙ্গাইল", "কিশোরগঞ্জ", "মানিকগঞ্জ", "মুন্সিগঞ্জ", "নরসিংদী", "ফরিদপুর", "গোপালগঞ্জ", "মাদারীপুর", "রাজবাড়ী", "শরীয়তপুর"],
  "চট্টগ্রাম": ["চট্টগ্রাম", "কক্সবাজার", "কুমিল্লা", "ব্রাহ্মণবাড়িয়া", "চাঁদপুর", "ফেনী", "লক্ষ্মীপুর", "নোয়াখালী", "বান্দরবান", "খাগড়াছড়ি", "রাঙ্গামাটি"],
  "রাজশাহী": ["রাজশাহী", "বগুড়া", "পাবনা", "সিরাজগঞ্জ", "নাটোর", "নওগাঁ", "চাঁপাইনবাবগঞ্জ", "জয়পুরহাট"],
  "খুলনা": ["খুলনা", "যশোর", "সাতক্ষীরা", "বাগেরহাট", "ঝিনাইদহ", "কুষ্টিয়া", "মাগুরা", "মেহেরপুর", "নড়াইল", "চুয়াডাঙ্গা"],
  "সিলেট": ["সিলেট", "মৌলভীবাজার", "হবিগঞ্জ", "সুনামগঞ্জ"],
  "বরিশাল": ["বরিশাল", "পটুয়াখালী", "ভোলা", "পিরোজপুর", "বরগুনা", "ঝালকাঠি"],
  "রংপুর": ["রংপুর", "দিনাজপুর", "কুড়িগ্রাম", "গাইবান্ধা", "নীলফামারী", "লালমনিরহাট", "ঠাকুরগাঁও", "পঞ্চগড়"],
  "ময়মনসিংহ": ["ময়মনসিংহ", "জামালপুর", "নেত্রকোণা", "শেরপুর"]
};

const divEl = document.getElementById('custDiv');
const distEl = document.getElementById('custDist');
Object.keys(BD).forEach(d => divEl.add(new Option(d, d)));
function fillDist(d) {
  distEl.innerHTML = '';
  (BD[d] || []).forEach(x => distEl.add(new Option(x, x)));
  syncDel();
}
function syncDel() {
  const val = distEl.value === 'ঢাকা' ? '70' : '120';
  document.querySelector(`input[name="del"][value="${val}"]`).checked = true;
  calc();
}
divEl.addEventListener('change', () => fillDist(divEl.value));
distEl.addEventListener('change', syncDel);
fillDist('ঢাকা');

document.querySelectorAll('#varList .var-row').forEach(r => {
  const vEl = r.querySelector('.q-v');
  r.querySelector('.q-m').addEventListener('click', () => {
    window.v2HasCustomQty = true;
    const c = parseInt(vEl.textContent, 10);
    if (c > 0) { vEl.textContent = c - 1; calc(); }
  });
  r.querySelector('.q-p').addEventListener('click', () => {
    window.v2HasCustomQty = true;
    vEl.textContent = parseInt(vEl.textContent, 10) + 1; calc();
  });
});
document.querySelectorAll('input[name="del"]').forEach(r => r.addEventListener('change', calc));
function normalizeV2Phone(raw) {
  const bnMap = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  let v = (raw || '').replace(/[০-৯]/g, d => bnMap[d]).replace(/[\s\-()]/g, '');
  if (v.startsWith('+880')) v = '0' + v.slice(4);
  else if (v.startsWith('880')) v = '0' + v.slice(3);
  return v;
}

function getV2SelectedItems() {
  const items = [];
  let totalQty = 0;
  let subtotal = 0;
  document.querySelectorAll('#varList .var-row').forEach(row => {
    const qty = parseInt(row.querySelector('.q-v')?.textContent || '0', 10);
    const price = parseInt(row.dataset.price || '2200', 10);
    if (qty > 0) {
      const name = row.querySelector('.vr-info strong')?.textContent?.trim() || row.dataset.id;
      const size = row.querySelector('.v-size')?.value || 'L';
      items.push({ id: row.dataset.id, name, size, qty, price });
      totalQty += qty;
      subtotal += qty * price;
    }
  });
  return { items, totalQty, subtotal };
}

function collectV2Customer(form) {
  const nameEl = document.getElementById('custName') || form.querySelector('input[type="text"]');
  const phoneEl = document.getElementById('custPhone');
  const altEl = document.getElementById('custAlt') || document.getElementById('custAltPhone') || form.querySelector('input[placeholder*="বিকল্প"]');
  const thanaEl = document.getElementById('custThana') || form.querySelector('input[placeholder*="উপজেলা"]');
  const addrEl = document.getElementById('custAddr') || form.querySelector('textarea');
  const noteEl = document.getElementById('custNote') || form.querySelector('input[placeholder*="নোট"]');
  const sels = form.querySelectorAll('select:not(.v-size)');
  const divVal = sels[0] ? sels[0].value : '';
  const distVal = sels[1] ? sels[1].value : '';
  const phone = normalizeV2Phone(phoneEl ? phoneEl.value : '');
  if (phoneEl && phone !== phoneEl.value) phoneEl.value = phone;
  return {
    name: nameEl ? nameEl.value.trim() : '',
    phone,
    altPhone: altEl ? normalizeV2Phone(altEl.value) : '',
    div: divVal,
    dist: distVal,
    thana: thanaEl ? thanaEl.value.trim() : '',
    addr: addrEl ? addrEl.value.trim() : '',
    note: noteEl ? noteEl.value.trim() : ''
  };
}

document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  if (typeof window.validateV2OrderForm === 'function') {
    if (!window.validateV2OrderForm()) return;
  }
  const { items, totalQty, subtotal } = getV2SelectedItems();
  const cust = collectV2Customer(e.target);

  const discount = totalQty >= 2 ? 200 : 0;
  const delInput = document.querySelector('input[name="del"]:checked');
  const delivery = delInput ? parseInt(delInput.value, 10) : 70;
  const delEta = delivery === 70 ? 'ঢাকার ভেতরে (২৪–৪৮ ঘণ্টা)' : 'ঢাকার বাইরে (২–৩ দিন)';
  const grandTotal = subtotal - discount + delivery;
  const totalText = document.getElementById('sTot')?.textContent || fmt(grandTotal);
  const itemSummary = items.map(it => `${it.name} (${it.size} × ${it.qty})`).join(', ');
  const fullAddr = [cust.addr, cust.thana, cust.dist, cust.div].filter(Boolean).join(', ');
  const orderId = `#TC-${Math.floor(100000 + Math.random() * 900000)}`;

  if (typeof window.trackV2MetaEvent === 'function') {
    window.trackV2MetaEvent('Purchase', {
      value: grandTotal,
      currency: 'BDT',
      num_items: totalQty,
      content_type: 'product',
      contents: items.map(it => ({ id: it.id, quantity: it.qty, item_price: it.price }))
    });
  }

  const receiptHtml = `
    <div><strong>অর্ডার আইডি:</strong> ${orderId}</div>
    <div><strong>ক্রেতা:</strong> ${cust.name} (${cust.phone}${cust.altPhone ? ', বিকল্প: ' + cust.altPhone : ''})</div>
    <div><strong>ঠিকানা:</strong> ${fullAddr}</div>
    <div><strong>প্রোডাক্ট:</strong> ${itemSummary}</div>
    <div><strong>ডেলিভারি:</strong> ${delEta} — ${fmt(delivery)}</div>
    ${discount > 0 ? `<div><strong>কম্বো ডিসকাউন্ট:</strong> - ${fmt(discount)}</div>` : ''}
    <div><strong>সর্বমোট (COD):</strong> <strong>${totalText}</strong></div>
    ${cust.note ? `<div><strong>অর্ডার নোট:</strong> ${cust.note}</div>` : ''}
  `;

  const waText = [
    `নতুন অর্ডার ${orderId} (T&C):`,
    `নাম: ${cust.name}`,
    `মোবাইল: ${cust.phone}${cust.altPhone ? ' | বিকল্প: ' + cust.altPhone : ''}`,
    `ঠিকানা: ${fullAddr}`,
    `অর্ডার: ${itemSummary}`,
    `সাবটোটাল: ${fmt(subtotal)}`,
    discount > 0 ? `কম্বো ডিসকাউন্ট: - ${fmt(discount)}` : '',
    `ডেলিভারি (${delEta}): ${fmt(delivery)}`,
    `সর্বমোট: ${totalText} (ক্যাশ অন ডেলিভারি)`,
    cust.note ? `নোট: ${cust.note}` : ''
  ].filter(Boolean).join('\n');

  const waHref = `https://wa.me/8801773355222?text=${encodeURIComponent(waText)}`;
  const summaryText = `অর্ডার ${orderId} নিশ্চিত হয়েছে — শীঘ্রই আমাদের টিম কনফার্মেশন কল দেবে।`;
  const modal = document.getElementById('v2ConfirmModal');
  const modalSummary = document.getElementById('v2ModalSummary');
  const modalReceipt = document.getElementById('v2ReceiptBox');
  const modalWaBtn = document.getElementById('v2ModalWaBtn');

  if (modal && modalSummary) {
    modalSummary.textContent = summaryText;
    if (modalReceipt) modalReceipt.innerHTML = receiptHtml;
    if (modalWaBtn) modalWaBtn.href = waHref;
    window.v2LastOrderText = waText;
    modal.style.display = 'flex';
  }

  try {
    localStorage.setItem('tc_v2_last_order', JSON.stringify({
      orderId, summaryText, receiptHtml, waText, waHref, total: totalText
    }));
    if (typeof window.renderSavedV2Order === 'function') window.renderSavedV2Order();
  } catch (err) { /* ignore storage errors */ }

  e.target.reset();
  if (typeof window.clearV2FieldStates === 'function') window.clearV2FieldStates();
  const firstSel = e.target.querySelector('select:not(.v-size)');
  if (firstSel) firstSel.dispatchEvent(new Event('change'));
  if (typeof window.resetV2OrderState === 'function') window.resetV2OrderState();
});
calc();

// FAQ Accordion
document.querySelectorAll('#faqList .faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('open');
    btn.querySelector('span').textContent = item.classList.contains('open') ? '−' : '+';
  });
});

// Full-Screen Image Lightbox (Zoom on Click)
(function initLightbox() {
  const style = document.createElement('style');
  style.textContent = `
    .p-img-wrap img, .strip-3 img { cursor: zoom-in; }
    #tcLightbox {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.92);
      display: none; align-items: center; justify-content: center;
      z-index: 9999; padding: 20px; cursor: zoom-out;
    }
    #tcLightbox img { max-width: 95vw; max-height: 92vh; object-fit: contain; border-radius: 12px; }
    #tcLightboxClose {
      position: absolute; top: 18px; right: 24px; background: #fff; color: #0f172a;
      border: none; width: 40px; height: 40px; border-radius: 50%; font-size: 20px;
      font-weight: 800; cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const lb = document.createElement('div');
  lb.id = 'tcLightbox';
  lb.innerHTML = '<button id="tcLightboxClose" type="button">✕</button><img id="tcLightboxImg" src="" alt="Zoom" />';
  document.body.appendChild(lb);

  const lbImg = document.getElementById('tcLightboxImg');
  document.querySelectorAll('.p-img-wrap img, .strip-3 img').forEach((img) => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lb.style.display = 'flex';
    });
  });
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.id === 'tcLightboxClose') lb.style.display = 'none';
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') lb.style.display = 'none';
  });
})();

// ==========================================
// META PIXEL & V2 AD-CONVERSION UPGRADES
// ==========================================
// এখানে আপনার Meta Pixel ID বসালে অটোমেটিক PageView, ViewContent, InitiateCheckout ও Purchase ট্র্যাক হবে
const V2_META_PIXEL_ID = '';

(function initV2MetaPixel() {
  if (!V2_META_PIXEL_ID || typeof window.fbq === 'function') return;
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', V2_META_PIXEL_ID);
  window.fbq('track', 'PageView');
})();

window.trackV2MetaEvent = function (eventName, params = {}) {
  if (typeof window.fbq === 'function') {
    window.fbq('track', eventName, params);
  }
};

// 1-Tap Call Button, Confirmation Modal, Itemized Summary Sync & Mobile Sticky Bar
(function initV2Extras() {
  window.trackV2MetaEvent('ViewContent', {
    content_name: 'T&C 2-in-1 & BOSS Winter Collection',
    content_type: 'product_group',
    value: 2200,
    currency: 'BDT'
  });

  // Track InitiateCheckout once user interacts with checkout form
  const form = document.getElementById('orderForm');
  let checkoutTracked = false;
  if (form) {
    form.addEventListener('focusin', () => {
      if (!checkoutTracked) {
        checkoutTracked = true;
        window.trackV2MetaEvent('InitiateCheckout', { currency: 'BDT', value: 2200 });
      }
    }, { once: true });
  }

  // Blur normalizer on phone inputs
  const phoneInput = document.getElementById('custPhone');
  if (phoneInput) {
    phoneInput.addEventListener('blur', () => {
      const cleaned = normalizeV2Phone(phoneInput.value);
      if (cleaned !== phoneInput.value) phoneInput.value = cleaned;
    });
  }

  // Responsive Call Button (matches styles.css .call-btn)
  const callBtn = document.createElement('a');
  callBtn.href = 'tel:+8801773355222';
  callBtn.className = 'call-btn';
  callBtn.title = 'সরাসরি কল করুন';
  callBtn.textContent = '📞 কল করুন';
  document.body.appendChild(callBtn);

  // Mobile Sticky Bottom Order Bar
  const stickyBar = document.createElement('div');
  stickyBar.className = 'v2-mobile-sticky';
  stickyBar.innerHTML = `
    <div>
      <div class="v2-msb-price" id="v2StickyPrice">৳ ২,২৭০</div>
      <div class="v2-msb-sub">২টি নিলে ৳ ২০০ ছাড় • COD</div>
    </div>
    <a href="#orderForm" class="btn-accent btn-sm">অর্ডার করুন</a>
  `;
  document.body.appendChild(stickyBar);

  // Order Confirmation Modal
  const modal = document.createElement('div');
  modal.id = 'v2ConfirmModal';
  modal.className = 'v2-modal';
  modal.innerHTML = `
    <div class="v2-modal-card">
      <div class="v2-modal-icon">✅</div>
      <h3>আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে!</h3>
      <p id="v2ModalSummary"></p>
      <div id="v2ReceiptBox" class="receipt-box"></div>
      <div class="v2-modal-actions">
        <a id="v2ModalWaBtn" href="https://wa.me/8801773355222" target="_blank" rel="noopener" class="btn-accent btn-block btn-lg btn-wa-order">💬 WhatsApp-এ অর্ডার কনফার্ম করুন</a>
        <button type="button" id="v2CopyOrderBtn" class="btn-accent btn-block btn-lg btn-copy-modal">📋 অর্ডার ডিটেইলস কপি করুন</button>
        <button type="button" id="v2CloseModal" class="btn-dark btn-block btn-lg">ঠিক আছে</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  window.resetV2OrderState = function () {
    window.v2HasCustomQty = false;
    document.querySelectorAll('#varList .var-row').forEach(row => {
      const isWhite = row.dataset.id === 'white';
      const qv = row.querySelector('.q-v');
      if (qv) qv.textContent = isWhite ? '1' : '0';
      const sz = row.querySelector('.v-size');
      if (sz) sz.value = 'L';
      row.classList.toggle('active', isWhite);
    });
    if (typeof calc === 'function') calc();
    syncV2Summary();
  };

  document.getElementById('v2CloseModal')?.addEventListener('click', () => {
    modal.style.display = 'none';
  });
  modal.addEventListener('click', ev => {
    if (ev.target === modal) {
      modal.style.display = 'none';
    }
  });

  document.getElementById('v2CopyOrderBtn')?.addEventListener('click', async () => {
    const copyBtn = document.getElementById('v2CopyOrderBtn');
    const text = window.v2LastOrderText || document.getElementById('v2ReceiptBox')?.innerText || '';
    if (!text || !copyBtn) return;
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = '✓ অর্ডার ডিটেইলস কপি হয়েছে!';
      setTimeout(() => { copyBtn.textContent = '📋 অর্ডার ডিটেইলস কপি করুন'; }, 2200);
    } catch (e) {
      copyBtn.textContent = '✓ কপি করতে টেক্সট সিলেক্ট করুন';
    }
  });

  function formatBn(n) {
    return '৳ ' + Number(n).toLocaleString('bn-BD');
  }

  function syncV2Summary() {
    const listEl = document.getElementById('sumItemsList');
    const { items } = getV2SelectedItems();
    if (listEl) {
      if (!items.length) {
        listEl.innerHTML = '<div><span style="color:#b91c1c;">কোনো জ্যাকেট সিলেক্ট করা হয়নি</span><strong>৳ ০</strong></div>';
      } else {
        listEl.innerHTML = items
          .map(it => `<div><span>${it.name} (${it.size} × ${it.qty})</span><strong>${formatBn(it.qty * it.price)}</strong></div>`)
          .join('');
      }
    }
    const stickyPrice = document.getElementById('v2StickyPrice');
    const sTot = document.getElementById('sTot');
    if (stickyPrice && sTot && items.length) {
      stickyPrice.textContent = sTot.textContent;
    }
  }

  function setV2FieldState(inputEl, msgEl, state, text) {
    if (!inputEl || !msgEl) return;
    inputEl.classList.remove('is-invalid', 'is-valid');
    msgEl.className = 'field-msg';
    msgEl.textContent = text || '';
    if (state === 'err') {
      inputEl.classList.add('is-invalid');
      msgEl.classList.add('err');
    } else if (state === 'hint') {
      msgEl.classList.add('hint');
    } else if (state === 'ok') {
      inputEl.classList.add('is-valid');
      msgEl.classList.add('ok');
    }
  }

  function checkV2VariantQty(scrollOnError) {
    const { totalQty } = getV2SelectedItems();
    const errEl = document.getElementById('variantErr');
    if (errEl) {
      errEl.classList.toggle('show', totalQty < 1);
      if (totalQty < 1 && scrollOnError) {
        document.getElementById('varList')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    return totalQty >= 1;
  }

  function validateV2PhoneInput(inputId, msgId, required, mode) {
    const el = document.getElementById(inputId);
    const msgEl = document.getElementById(msgId);
    if (!el || !msgEl) return true;
    const raw = el.value.trim();
    const v = normalizeV2Phone(raw);
    const isTransientIntl = mode === 'input' && (raw === '+' || raw === '+8' || raw === '+88' || raw === '8' || raw === '88');

    if (!v) {
      if (required && mode !== 'input') {
        setV2FieldState(el, msgEl, 'err', 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)');
        return false;
      }
      setV2FieldState(el, msgEl, '', '');
      return !required;
    }

    if (isTransientIntl) {
      setV2FieldState(el, msgEl, 'hint', 'বাকি নম্বর লিখুন (01 দিয়ে শুরু করে মোট ১১ ডিজিট)');
      return false;
    }

    if (/[^0-9]/.test(v)) {
      setV2FieldState(el, msgEl, 'err', 'শুধুমাত্র ইংরেজি বা বাংলা সংখ্যা ব্যবহার করুন (যেমন: 017XXXXXXXX)');
      return false;
    }

    if ((v.length === 1 && v !== '0') || (v.length >= 2 && !/^01[3-9]/.test(v))) {
      setV2FieldState(el, msgEl, 'err', 'নম্বর 013–019 দিয়ে শুরু হতে হবে (যেমন: 017XXXXXXXX)');
      return false;
    }

    if (v.length > 11) {
      setV2FieldState(el, msgEl, 'err', `১১ ডিজিটের বেশি হয়েছে (${v.length} ডিজিট) — সঠিক ১১ ডিজিট দিন`);
      return false;
    }

    if (v.length < 11) {
      if (mode === 'input') {
        setV2FieldState(el, msgEl, 'hint', `আরও ${11 - v.length}টি সংখ্যা দিন (মোট ১১ ডিজিট লাগবে)`);
      } else {
        setV2FieldState(el, msgEl, 'err', `সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন — আর ${11 - v.length}টি সংখ্যা বাকি`);
      }
      return false;
    }

    setV2FieldState(el, msgEl, 'ok', `✓ সঠিক মোবাইল নম্বর (${v})`);
    return true;
  }

  function validateV2Text(inputId, msgId, minLen, errText, mode) {
    const el = document.getElementById(inputId);
    const msgEl = document.getElementById(msgId);
    if (!el || !msgEl) return true;
    const val = el.value.trim();
    if (val.length >= minLen) {
      setV2FieldState(el, msgEl, 'ok', '');
      msgEl.className = 'field-msg';
      return true;
    }
    if (mode === 'input' && val.length === 0) {
      setV2FieldState(el, msgEl, '', '');
      return false;
    }
    if (mode !== 'input') {
      setV2FieldState(el, msgEl, 'err', errText);
    }
    return false;
  }

  window.clearV2FieldStates = function () {
    document.querySelectorAll('#orderForm .field-msg').forEach(m => {
      m.className = 'field-msg';
      m.textContent = '';
    });
    document.querySelectorAll('#orderForm .is-valid, #orderForm .is-invalid').forEach(el => {
      el.classList.remove('is-valid', 'is-invalid');
    });
    document.getElementById('variantErr')?.classList.remove('show');
  };

  window.validateV2OrderForm = function () {
    const okQty = checkV2VariantQty(false);
    const okName = validateV2Text('custName', 'errCustName', 2, 'অনুগ্রহ করে আপনার নাম লিখুন', 'submit');
    const okPhone = validateV2PhoneInput('custPhone', 'errCustPhone', true, 'submit');
    const okThana = validateV2Text('custThana', 'errCustThana', 2, 'উপজেলা বা থানার নাম লিখুন', 'submit');
    const okAlt = validateV2PhoneInput('custAlt', 'errCustAlt', false, 'submit');
    const okAddr = validateV2Text('custAddr', 'errCustAddr', 4, 'বিস্তারিত ঠিকানা (বাসা, রোড, এলাকা) লিখুন', 'submit');

    const firstInvalid =
      (!okQty && document.getElementById('variantErr')) ||
      (!okName && document.getElementById('custName')) ||
      (!okPhone && document.getElementById('custPhone')) ||
      (!okThana && document.getElementById('custThana')) ||
      (!okAlt && document.getElementById('custAlt')) ||
      (!okAddr && document.getElementById('custAddr'));

    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof firstInvalid.focus === 'function' && firstInvalid !== document.getElementById('variantErr')) {
        firstInvalid.focus();
      }
      return false;
    }
    return true;
  };

  const v2NameEl = document.getElementById('custName');
  const v2PhoneEl = document.getElementById('custPhone');
  const v2AltEl = document.getElementById('custAlt');
  const v2ThanaEl = document.getElementById('custThana');
  const v2AddrEl = document.getElementById('custAddr');

  v2NameEl?.addEventListener('blur', () => validateV2Text('custName', 'errCustName', 2, 'অনুগ্রহ করে আপনার নাম লিখুন', 'blur'));
  v2NameEl?.addEventListener('input', () => validateV2Text('custName', 'errCustName', 2, 'অনুগ্রহ করে আপনার নাম লিখুন', 'input'));

  v2PhoneEl?.addEventListener('input', () => validateV2PhoneInput('custPhone', 'errCustPhone', true, 'input'));
  v2PhoneEl?.addEventListener('blur', () => {
    const cleaned = normalizeV2Phone(v2PhoneEl.value);
    if (cleaned !== v2PhoneEl.value && /^01\d*$/.test(cleaned)) v2PhoneEl.value = cleaned;
    validateV2PhoneInput('custPhone', 'errCustPhone', true, 'blur');
  });

  v2AltEl?.addEventListener('input', () => validateV2PhoneInput('custAlt', 'errCustAlt', false, 'input'));
  v2AltEl?.addEventListener('blur', () => {
    const cleaned = normalizeV2Phone(v2AltEl.value);
    if (cleaned !== v2AltEl.value && /^01\d*$/.test(cleaned)) v2AltEl.value = cleaned;
    validateV2PhoneInput('custAlt', 'errCustAlt', false, 'blur');
  });

  v2ThanaEl?.addEventListener('blur', () => validateV2Text('custThana', 'errCustThana', 2, 'উপজেলা বা থানার নাম লিখুন', 'blur'));
  v2ThanaEl?.addEventListener('input', () => validateV2Text('custThana', 'errCustThana', 2, 'উপজেলা বা থানার নাম লিখুন', 'input'));

  v2AddrEl?.addEventListener('blur', () => validateV2Text('custAddr', 'errCustAddr', 4, 'বিস্তারিত ঠিকানা (বাসা, রোড, এলাকা) লিখুন', 'blur'));
  v2AddrEl?.addEventListener('input', () => validateV2Text('custAddr', 'errCustAddr', 4, 'বিস্তারিত ঠিকানা (বাসা, রোড, এলাকা) লিখুন', 'input'));

  document.addEventListener('click', ev => {
    if (ev.target.closest('.q-p, .q-m, .select-prod, .del-box label')) {
      setTimeout(() => {
        syncV2Summary();
        checkV2VariantQty(false);
      }, 0);
    }
  });
  document.addEventListener('change', ev => {
    if (ev.target.matches('.v-size, input[name="del"], select:not(.v-size)')) {
      setTimeout(syncV2Summary, 0);
    }
  });

  window.syncV2SummaryExternal = syncV2Summary;

  document.getElementById('waOrderBtn')?.addEventListener('click', () => {
    if (typeof window.validateV2OrderForm === 'function' && !window.validateV2OrderForm()) return;
    const { items, totalQty, subtotal } = getV2SelectedItems();
    if (totalQty < 1) {
      checkV2VariantQty(true);
      return;
    }
    const cust = form ? collectV2Customer(form) : { name: '', phone: '', altPhone: '', div: '', dist: '', thana: '', addr: '', note: '' };
    const itemSummary = items.map(it => `${it.name} (${it.size} × ${it.qty})`).join(', ');
    const fullAddr = [cust.addr, cust.thana, cust.dist, cust.div].filter(Boolean).join(', ');
    const discount = totalQty >= 2 ? 200 : 0;
    const delivery = parseInt(document.querySelector('input[name="del"]:checked')?.value || '70', 10);
    const delEta = delivery === 70 ? 'ঢাকার ভেতরে (২৪–৪৮ ঘণ্টা)' : 'ঢাকার বাইরে (২–৩ দিন)';
    const grandTotal = subtotal - discount + delivery;
    const totalText = document.getElementById('sTot')?.textContent || formatBn(grandTotal);
    window.trackV2MetaEvent('InitiateCheckout', { currency: 'BDT', value: grandTotal, num_items: totalQty });
    const msg = [
      `নতুন অর্ডার (T&C):`,
      `নাম: ${cust.name}`,
      `মোবাইল: ${cust.phone}${cust.altPhone ? ' | বিকল্প: ' + cust.altPhone : ''}`,
      `ঠিকানা: ${fullAddr}`,
      `প্রোডাক্ট: ${itemSummary}`,
      `সাবটোটাল: ${formatBn(subtotal)}`,
      discount > 0 ? `কম্বো ডিসকাউন্ট: - ${formatBn(discount)}` : '',
      `ডেলিভারি (${delEta}): ${formatBn(delivery)}`,
      `সর্বমোট: ${totalText} (ক্যাশ অন ডেলিভারি)`,
      cust.note ? `নোট: ${cust.note}` : ''
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/8801773355222?text=${encodeURIComponent(msg)}`, '_blank');
  });

  // Saved Order Receipt Banner
  window.renderSavedV2Order = function () {
    const wrap = document.getElementById('savedOrderWrap');
    if (!wrap) return;
    try {
      const raw = localStorage.getItem('tc_v2_last_order');
      if (!raw) { wrap.style.display = 'none'; return; }
      const saved = JSON.parse(raw);
      wrap.innerHTML = `<span>📦 আপনার সর্বশেষ অর্ডার <strong>${saved.orderId}</strong> (${saved.total}) সংরক্ষিত আছে</span><button type="button" id="reopenV2LastOrderBtn">রিসিপ্ট দেখুন</button>`;
      wrap.style.display = 'flex';
      document.getElementById('reopenV2LastOrderBtn')?.addEventListener('click', () => {
        const ms = document.getElementById('v2ModalSummary');
        const rb = document.getElementById('v2ReceiptBox');
        const wb = document.getElementById('v2ModalWaBtn');
        if (ms) ms.textContent = saved.summaryText;
        if (rb) rb.innerHTML = saved.receiptHtml;
        if (wb) wb.href = saved.waHref;
        window.v2LastOrderText = saved.waText;
        modal.style.display = 'flex';
      });
    } catch (e) { wrap.style.display = 'none'; }
  };
  window.renderSavedV2Order();

  // Toast when picking a card CTA
  const pickToast = document.createElement('div');
  pickToast.className = 'toast-pick';
  document.body.appendChild(pickToast);
  let pickTimer = null;
  window.showV2PickToast = function (msg) {
    pickToast.textContent = msg;
    pickToast.style.display = 'block';
    clearTimeout(pickTimer);
    pickTimer = setTimeout(() => { pickToast.style.display = 'none'; }, 2400);
  };

  // Auto-hide mobile sticky bar when #orderForm is visible in viewport
  if (form && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      const inView = entries[0]?.isIntersecting;
      stickyBar.classList.toggle('hide-sticky', !!inView);
      document.body.classList.toggle('sticky-hidden', !!inView);
    }, { threshold: 0.08 });
    io.observe(form);
  }

  syncV2Summary();
})();
