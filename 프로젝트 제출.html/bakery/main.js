// 1. 실제 베이커리 고화질 이미지가 적용된 메뉴 데이터 (총 10종)
const PRODUCTS = [
  {
    id: 1,
    name: '시오 소금빵',
    category: 'bread',
    tag: 'BEST 1위',
    price: 3300,
    desc: '프랑스산 고메버터와 안데스 빙하소금으로 구워 겉바속촉한 시그니처 빵',
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: '이즈니 버터 크루아상',
    category: 'pastry',
    tag: '인기',
    price: 4200,
    desc: '27겹의 얇은 페이스트리 결이 살아있는 정통 프랑스식 크루아상',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: '통단팥 브리오슈',
    category: 'bread',
    tag: '스테디셀러',
    price: 3500,
    desc: '직접 끓인 국내산 팥앙금과 호두를 아낌없이 채운 클래식 단팥빵',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: '발효 탕종 우유식빵',
    category: 'bread',
    tag: '당일생산',
    price: 5500,
    desc: '100% 국내산 1등급 우유와 탕종 반죽으로 다음 날까지 촉촉한 식빵',
    image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: '다크 초코칩 머핀',
    category: 'dessert',
    tag: '달콤추천',
    price: 3800,
    desc: '벨기에산 다크 초콜릿 청크가 듬뿍 박혀 아메리카노와 어울리는 머핀',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: '딸기 생크림 홀케이크',
    category: 'dessert',
    tag: '예약인기',
    price: 29000,
    desc: '동물성 100% 생크림과 제철 생딸기를 층층이 올린 수제 케이크',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7,
    name: '갈릭 바게트 러스크',
    category: 'bread',
    tag: '바삭고소',
    price: 4500,
    desc: '천연 발효 바게트에 국내산 마늘 버터 소스를 듬뿍 발라 구운 바게트',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 8,
    name: '시나몬 롤 데니쉬',
    category: 'pastry',
    tag: '신메뉴',
    price: 4600,
    desc: '향긋한 실론 시나몬 슈가와 크림치즈 글레이즈를 얹은 결이 살아있는 롤',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 9,
    name: '무화과 호밀 사워도우',
    category: 'bread',
    tag: '건강빵',
    price: 6200,
    desc: '설탕과 버터 없이 천연 발효종과 건무화과, 호두를 넣어 구운 건강 식사빵',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 10,
    name: '에그 바닐라 타르트',
    category: 'dessert',
    tag: '오후간식',
    price: 3600,
    desc: '바삭한 퍼프 페이스트리 쉘 속에 마다가스카르 바닐라빈 커스터드를 채운 타르트',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80'
  }
];

// 2. 직영점 및 가맹점 데이터
const STORES = [
  {
    name: '안동 중앙본점',
    type: 'main',
    typeLabel: '본점 · 직영',
    address: '경북 안동시 경동로 1375 (송천동)',
    hours: '매일 07:30 - 22:00',
    phone: '054-xxx-xxxx'
  },
  {
    name: '서울 성수 연무장점',
    type: 'main',
    typeLabel: '직영점',
    address: '서울 성동구 연무장길 45 1층',
    hours: '매일 08:00 - 22:30',
    phone: '02-xxx-xxxx'
  },
  {
    name: '대구 동성로 가맹점',
    type: 'franchise',
    typeLabel: '가맹점',
    address: '대구 중구 동성로2길 28',
    hours: '매일 08:00 - 22:00',
    phone: '053-xxx-xxxx'
  },
  {
    name: '부산 서면 전포가맹점',
    type: 'franchise',
    typeLabel: '가맹점',
    address: '부산 부산진구 전포대로 199',
    hours: '매일 08:30 - 22:00',
    phone: '051-xxx-xxxx'
  }
];

// 초기 샘플 문의 데이터
const INQUIRIES = [
  {
    type: '단체 주문 문의',
    name: '김*수',
    content: '이번 주 금요일 오전 10시 소금빵 30개 단체 픽업 가능할까요?',
    status: '답변완료'
  },
  {
    type: '케이크 예약',
    name: '이*연',
    content: '딸기 생크림 홀케이크 레터링 문구 추가 문의드립니다.',
    status: '접수완료'
  }
];

let cart = [];
let currentUser = null;
let currentCategory = 'all';

// 상품 목록 렌더링 (로그인 상태에 따라 회원 10% 할인가 즉시 표시)
function renderProducts(category = currentCategory) {
  currentCategory = category;
  const grid = document.getElementById('product-grid');
  const filtered = category === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(item => item.category === category);

  grid.innerHTML = filtered.map(item => {
    const memberPrice = Math.floor(item.price * 0.9);
    const priceHtml = currentUser
      ? `<div class="price-box">
           <span class="orig-price">${item.price.toLocaleString()}원</span>
           <span class="price"><span class="member-badge">회원가</span>${memberPrice.toLocaleString()}원</span>
         </div>`
      : `<div class="price-box">
           <span class="price">${item.price.toLocaleString()}원</span>
         </div>`;

    return `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="product-tag">${item.tag}</span>
        </div>
        <div class="product-body">
          <h3>${item.name}</h3>
          <p class="product-desc">${item.desc}</p>
          <div class="product-bottom">
            ${priceHtml}
            <button class="add-btn" type="button" onclick="addToCart(${item.id})">담기</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// 매장 목록 렌더링
function renderStores(region = 'all') {
  const list = document.getElementById('store-list');
  const filtered = region === 'all'
    ? STORES
    : STORES.filter(store => store.type === region);

  list.innerHTML = filtered.map(store => `
    <article class="store-card">
      <span class="store-type">${store.typeLabel}</span>
      <h3>${store.name}</h3>
      <p>📍 ${store.address}</p>
      <p>🕒 ${store.hours}</p>
      <p>📞 ${store.phone}</p>
    </article>
  `).join('');
}

// 고객 문의 내역 렌더링
function renderInquiries() {
  const list = document.getElementById('inquiry-list');
  list.innerHTML = INQUIRIES.map(inq => `
    <li class="inquiry-item">
      <div class="inquiry-item-top">
        <span>[${inq.type}] ${inq.name}</span>
        <span class="status-badge">${inq.status}</span>
      </div>
      <p>${inq.content}</p>
    </li>
  `).join('');
}

// 장바구니 담기
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

// 장바구니 수량 삭제
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

// 장바구니 및 멤버십 할인 금액 계산
function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const itemsEl = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('subtotal-price');
  const discountEl = document.getElementById('discount-price');
  const finalEl = document.getElementById('final-price');
  const rate = parseFloat(document.getElementById('discount-select').value);

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.floor(subtotal * rate);
  const finalPrice = subtotal - discount;

  countEl.textContent = totalQty;
  subtotalEl.textContent = subtotal.toLocaleString();
  discountEl.textContent = discount.toLocaleString();
  finalEl.textContent = finalPrice.toLocaleString();

  if (cart.length === 0) {
    itemsEl.innerHTML = '<li style="color:#6e625d; text-align:center; padding:30px 0;">장바구니가 비어 있습니다.</li>';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <li class="cart-item">
      <div>
        <strong>${item.name}</strong> x ${item.qty}개<br />
        <span>${(item.price * item.qty).toLocaleString()}원</span>
      </div>
      <button type="button" onclick="removeFromCart(${item.id})" style="border:none; background:none; color:#d32f2f; cursor:pointer;">삭제</button>
    </li>
  `).join('');
}

// 이벤트 바인딩
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderStores();
  renderInquiries();
  updateCartUI();

  // 메뉴 카테고리 필터
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.category);
    });
  });

  // 매장 지역/구분 탭
  document.querySelectorAll('.store-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.store-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderStores(tab.dataset.region);
    });
  });

  // 로그인 모달 제어
  const loginModal = document.getElementById('login-modal');
  const loginOpenBtn = document.getElementById('login-open-btn');
  const loginCloseBtn = document.getElementById('login-close-btn');
  const statusBanner = document.getElementById('member-status-banner');

  loginOpenBtn.addEventListener('click', () => {
    if (currentUser) {
      if (confirm(`${currentUser}님, 로그아웃 하시겠습니까?`)) {
        currentUser = null;
        loginOpenBtn.textContent = '로그인';
        loginOpenBtn.classList.remove('logged-in');
        statusBanner.innerHTML = '로그인 시 전 품목 <strong>회원 전용 10% 할인가</strong>가 즉시 적용됩니다.';
        statusBanner.classList.remove('active-member');
        document.getElementById('discount-select').value = '0';
        renderProducts();
        updateCartUI();
      }
      return;
    }
    loginModal.classList.add('open');
  });

  loginCloseBtn.addEventListener('click', () => loginModal.classList.remove('open'));
  loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.classList.remove('open');
  });

  // 로그인 폼 제출
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const userId = document.getElementById('user-id').value.trim();
    if (!userId) return;

    currentUser = userId;
    loginOpenBtn.textContent = `${currentUser}님 (10%↓)`;
    loginOpenBtn.classList.add('logged-in');
    loginModal.classList.remove('open');

    statusBanner.innerHTML = `✨ <strong>${currentUser}님</strong> 환영합니다! 전 메뉴에 <strong>회원 전용 10% 할인가</strong>가 적용 중입니다.`;
    statusBanner.classList.add('active-member');

    // 메뉴 카드 가격 즉시 회원가로 재렌더링 및 장바구니 10% 자동 적용
    renderProducts();
    document.getElementById('discount-select').value = '0.10';
    updateCartUI();
  });

  // 고객 문의 폼 제출
  document.getElementById('inquiry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('inq-type').value;
    const rawName = document.getElementById('inq-name').value.trim();
    const content = document.getElementById('inq-content').value.trim();

    const maskedName = rawName.length >= 2
      ? rawName[0] + '*' + rawName.slice(2)
      : rawName;

    INQUIRIES.unshift({
      type,
      name: maskedName,
      content,
      status: '접수완료'
    });

    renderInquiries();
    e.target.reset();
    alert('문의가 정상적으로 접수되었습니다. 담당자 확인 후 연락드리겠습니다.');
  });

  // 장바구니 열기/닫기
  const drawer = document.getElementById('cart-drawer');
  document.getElementById('cart-open-btn').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('cart-close-btn').addEventListener('click', () => drawer.classList.remove('open'));

  // 할인율 변경 시 즉시 재계산
  document.getElementById('discount-select').addEventListener('change', updateCartUI);

  // 예약 주문 버튼
  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
      alert('장바구니에 빵을 먼저 담아주세요.');
      return;
    }
    const orderUser = currentUser ? `${currentUser}님 ` : '';
    alert(`${orderUser}총 ${document.getElementById('final-price').textContent}원 픽업 예약이 접수되었습니다!`);
    cart = [];
    updateCartUI();
    drawer.classList.remove('open');
  });
});
