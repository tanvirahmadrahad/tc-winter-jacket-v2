const fmt = n => '৳ ' + n.toLocaleString('en-US');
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
  document.getElementById('sQty').textContent = q;
  document.getElementById('sSub').textContent = fmt(sub);
  document.getElementById('sDiscRow').style.display = disc ? 'flex' : 'none';
  document.getElementById('sDel').textContent = fmt(del);
  document.getElementById('sTot').textContent = fmt(tot);
  document.getElementById('sBtn').textContent = `অর্ডার কনফার্ম করুন — ${fmt(tot)}`;
}

// Flip / Reverse & Model View toggle on the 3 product cards
document.querySelectorAll('#productCards .p-card').forEach(card => {
  const img = card.querySelector('img');
  const flipBtn = card.querySelector('.flip-btn');
  const modelBtn = card.querySelector('.model-btn');
  let mode = 'front';
  if (flipBtn) {
    flipBtn.addEventListener('click', () => {
      mode = mode === 'alt' ? 'front' : 'alt';
      img.src = mode === 'alt' ? img.dataset.alt : img.dataset.front;
    });
  }
  if (modelBtn && img.dataset.model) {
    modelBtn.addEventListener('click', () => {
      mode = mode === 'model' ? 'front' : 'model';
      img.src = mode === 'model' ? img.dataset.model : img.dataset.front;
    });
  }
});

// Select product from card -> scroll to #order and set qty 1
document.querySelectorAll('.select-prod').forEach(link => {
  link.addEventListener('click', () => {
    const id = link.dataset.id;
    document.querySelectorAll('#varList .var-row').forEach(r => {
      if (r.dataset.id === id) {
        const v = r.querySelector('.q-v');
        if (parseInt(v.textContent, 10) === 0) v.textContent = '1';
      }
    });
    calc();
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
    const c = parseInt(vEl.textContent, 10);
    if (c > 0) { vEl.textContent = c - 1; calc(); }
  });
  r.querySelector('.q-p').addEventListener('click', () => {
    vEl.textContent = parseInt(vEl.textContent, 10) + 1; calc();
  });
});
document.querySelectorAll('input[name="del"]').forEach(r => r.addEventListener('change', calc));
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  const phone = document.getElementById('custPhone').value.trim();
  if (!/^01[3-9]\d{8}$/.test(phone)) return alert('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।');
  alert(`ধন্যবাদ! আপনার অর্ডার (${document.getElementById('sTot').textContent}) সফলভাবে গৃহীত হয়েছে।`);
  e.target.reset();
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

// 1-Tap Call Button & Live Order Toast for v2
(function initV2Extras() {
  const callBtn = document.createElement('a');
  callBtn.href = 'tel:+8801773355222';
  callBtn.style.cssText = 'position:fixed;right:20px;bottom:74px;background:#1b365d;color:#fff;padding:10px 18px;border-radius:999px;font-weight:700;font-size:14px;text-decoration:none;z-index:150;box-shadow:0 6px 18px rgba(0,0,0,0.2);';
  callBtn.textContent = '📞 কল করুন';
  document.body.appendChild(callBtn);
})();
