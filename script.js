// SYLORA ÜRÜN VERİTABANI
const productsData = [
  {
    id: 1,
    name: "Sylora Hydra-Barrier Niacinamide Serum",
    category: "Cilt Bakımı",
    skinTypes: ["Yağlı", "Karma"],
    price: 420,
    rating: 4.9,
    ingredients: "%10 Niacinamide, %1 Çinko PCA, Hyaluronik Asit",
    benefit: "Gözenek görünümünü sıkılaştırır, T bölgesindeki sebumu dengeler.",
    image: "Sylora Hydra-Barrier Niacinamide Serum.jpeg"
  },
  {
    id: 2,
    name: "Sylora Rose-Ceramide Yoğun Nem Kremi",
    category: "Cilt Bakımı",
    skinTypes: ["Kuru", "Hassas"],
    price: 490,
    rating: 4.9,
    ingredients: "3'lü Seramid Kompleksi, Gül Suyu Özü, Skualen",
    benefit: "Cilt bariyerini onarır, kuruluk ve gerginlik hissini anında yatıştırır.",
    image: "Sylora Rose-Ceramide Yoğun Nem Kremi.jpeg"
  },
  {
    id: 3,
    name: "Sylora Matte Defense SPF 50+ Güneş Kremi",
    category: "Güneş Kremi",
    skinTypes: ["Yağlı", "Karma", "Normal"],
    price: 540,
    rating: 4.8,
    ingredients: "Yeni Nesil UV Filtreler, Yeşil Çay, Silika",
    benefit: "Beyaz iz ve parlama bırakmadan yüksek güneş koruması sağlar.",
    image: "Sylora Matte Defense SPF 50+ Güneş Kremi.jpeg"
  },
  {
    id: 4,
    name: "Sylora Cica Calm Yatıştırıcı Tonik",
    category: "Cilt Bakımı",
    skinTypes: ["Hassas", "Kuru", "Normal"],
    price: 360,
    rating: 4.7,
    ingredients: "Centella Asiatica, Panthenol B5, Allantoin",
    benefit: "Kızarıklık eğilimli hassas ciltleri nazikçe sakinleştirir ve nemlendirir.",
    image: "Sylora Cica Calm Yatıştırıcı Tonik.jpeg"
  },
  {
    id: 5,
    name: "Sylora Velvet Dew Nemlendirici Fondöten",
    category: "Makyaj",
    skinTypes: ["Kuru", "Normal", "Karma"],
    price: 610,
    rating: 4.8,
    ingredients: "Hyaluronik Asit, E Vitamini, Mineral Pigmentler",
    benefit: "Gözenekleri tıkamadan cilde doğal, sağlıklı ve saten bitişli kapatıcılık verir.",
    image: "Sylora Velvet Dew Nemlendirici Fondöten.jpeg"
  },
  {
    id: 6,
    name: "Sylora Silk Repair Argan & Keratin İksiri",
    category: "Saç Bakımı",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 395,
    rating: 4.8,
    ingredients: "Soğuk Sıkım Argan Yağı, Bitkisel Keratin, B7 Biotin",
    benefit: "Kırık saç uçlarını onarır, ağırlaştırmadan ipeksi parlaklık kazandırır.",
    image: "keratin foto.jpeg",
  },
  {
    id: 7,
    name: "Sylora Eau de Rose & Peony Parfüm 50ml",
    category: "Parfüm",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 890,
    rating: 5.0,
    ingredients: "Isparta Gülü, Beyaz Şakayık, Pudramsı Misk",
    benefit: "Gün boyu kalıcı, zarif pudra pembe çiçeksi imza koku.",
    image: "Sylora Eau de Rose & Peony Parfüm 50ml.jpeg"
  },
  {
    id: 8,
    name: "Sylora Hydra-Cloud Su Bazlı Jel Krem",
    category: "Cilt Bakımı",
    skinTypes: ["Yağlı", "Karma", "Normal"],
    price: 445,
    rating: 4.9,
    ingredients: "5 Moleküllü Hyaluronik Asit, Aloe Vera, B3 Vitamini",
    benefit: "Yağsız jel dokusuyla cilde ağırlık yapmadan 48 saat su deposu desteği sunar.",
    image: "Sylora Hydra-Cloud Su Bazlı Jel Krem.jpeg"
  },
  {
    id: 9,
    name: "Sylora Invisible Fluid SPF 50 Güneş Kremi",
    category: "Güneş Kremi",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 480,
    rating: 4.8,
    ingredients: "Geniş Spektrumlu UV Filtreler, Niacinamide, E Vitamini",
    benefit: "Hafif akışkan dokusuyla hızla emilir, günlük güneş koruması sağlar.",
    image: "Sylora Invisible Fluid SPF 50 Güneş Kremi.jpeg"
  },
  {
    id: 10,
    name: "Sylora Mineral Calm SPF 30 Güneş Losyonu",
    category: "Güneş Kremi",
    skinTypes: ["Hassas", "Kuru", "Normal"],
    price: 465,
    rating: 4.7,
    ingredients: "Çinko Oksit, Panthenol, Aloe Vera",
    benefit: "Hassas cildi yatıştırırken mineral filtrelerle korur.",
    image: "Sylora Mineral Calm SPF 30 Güneş Losyonu.jpeg"
  },
  {
    id: 11,
    name: "Sylora Matte Kiss Kadife Ruj",
    category: "Makyaj",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 285,
    rating: 4.8,
    ingredients: "Jojoba Yağı, E Vitamini, Mineral Pigmentler",
    benefit: "Dudakları kurutmadan yoğun renkli, kadifemsi mat bitiş sunar.",
    image: "Sylora Matte Kiss Kadife Ruj.jpeg"
  },
  {
    id: 12,
    name: "Sylora Color Muse 5'li Ruj Seti",
    category: "Makyaj",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 750,
    rating: 4.9,
    ingredients: "Shea Yağı, Kakao Yağı, E Vitamini",
    benefit: "Günlükten geceye beş farklı tonla nemli ve canlı dudaklar.",
    image: "Sylora Color Muse 5'li Ruj Seti.jpeg"
  },
  {
    id: 13,
    name: "Sylora Pure Blossom Parfüm 50ml",
    category: "Parfüm",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 820,
    rating: 4.8,
    ingredients: "Portakal Çiçeği, Yasemin, Beyaz Misk",
    benefit: "Ferah ve temiz hissi veren hafif çiçeksi koku.",
    image: "https://images.unsplash.com/photo-1458538977777-0549b2370168?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    name: "Sylora Amber Glow Parfüm 50ml",
    category: "Parfüm",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 940,
    rating: 4.9,
    ingredients: "Amber, Vanilya, Sandal Ağacı",
    benefit: "Akşam kullanımına uygun, sıcak ve kalıcı koku.",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 15,
    name: "Sylora Botanic Care Şampuan & Saç Kremi Seti",
    category: "Saç Bakımı",
    skinTypes: ["Normal", "Kuru", "Karma", "Yağlı", "Hassas"],
    price: 520,
    rating: 4.8,
    ingredients: "Argan Yağı, Keratin, Aloe Vera",
    benefit: "Saçı nazikçe temizler, yumuşatır ve kolay taranmasını sağlar.",
    image: "https://images.unsplash.com/photo-1760895535234-2c39c57cf187?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    name: "Sylora Gloss Therapy Saç Bakım İkilisi",
    category: "Saç Bakımı",
    skinTypes: ["Normal", "Kuru", "Karma"],
    price: 470,
    rating: 4.7,
    ingredients: "Hindistan Cevizi Yağı, B5 Vitamini, İpek Proteini",
    benefit: "Yıpranmış saçlara nem ve parlaklık kazandırır.",
    image: "https://images.unsplash.com/photo-1610705267928-1b9f2fa7f1c5?auto=format&fit=crop&w=600&q=80"
  }
];

// 8 SORULUK SYLORA CİLT ANALİZİ SORULARI
const quizQuestions = [
  {
    question: "1. Cildin gün sonunda genellikle nasıl görünüyor?",
    options: [
      { label: "Parlak ve Yağlı", desc: "Yüzümün tamamında belirgin parlama oluyor", score: "Yağlı" },
      { label: "Gergin ve Kuru", desc: "Pul pul dökülme veya kuruluk hissediyorum", score: "Kuru" },
      { label: "Karma (T Bölgesi Yağlı)", desc: "Alın ve burun parlarken yanaklarım normal/kuru", score: "Karma" },
      { label: "Kızarık ve Hassas", desc: "Hava değişiminde bile hemen kızarıyor", score: "Hassas" }
    ]
  },
  {
    question: "2. Yüzünü yıkadıktan 30 dakika sonra ne hissediyorsun?",
    options: [
      { label: "Hemen yağlanmaya başlıyor", desc: "Kısa sürede parlama geri geliyor", score: "Yağlı" },
      { label: "Çok gergin, acil krem istiyor", desc: "Nemlendirici sürmezsem rahatsız oluyorum", score: "Kuru" },
      { label: "Sadece T bölgesi parlıyor", desc: "Yanaklarım rahat ama alnım yağlanıyor", score: "Karma" },
      { label: "Yanma veya kızarıklık oluyor", desc: "Su bile bazen hassasiyet yaratıyor", score: "Hassas" }
    ]
  },
  {
    question: "3. Gözeneklerin yüzünde nasıl görünüyor?",
    options: [
      { label: "Geniş ve belirgin", desc: "Özellikle yanak ve burun çevresinde açık", score: "Yağlı" },
      { label: "Neredeyse görünmüyor", desc: "Çok küçük ve sıkı yapıda", score: "Kuru" },
      { label: "Sadece burun ve çenede belirgin", desc: "Yanaklarımda gözenek görünümü az", score: "Karma" },
      { label: "İnce dokulu ama kızarık", desc: "Gözenekten çok kılcal kızarıklık var", score: "Hassas" }
    ]
  },
  {
    question: "4. Yeni bir cilt bakım ürünü denediğinde cildin nasıl tepki veriyor?",
    options: [
      { label: "Ağır kremler sivilce yapıyor", desc: "Su bazlı olmayan ürünlerde akne oluşuyor", score: "Yağlı" },
      { label: "Hızla emiyor, doymuyor", desc: "Yoğun yapılı kremleri bile hemen çekiyor", score: "Kuru" },
      { label: "Bölgesel farklı tepki veriyor", desc: "T bölgesinde parlama, yanakta kuruluk oluyor", score: "Karma" },
      { label: "Kolayca irrite oluyor", desc: "Parfümlü veya asitli içerikler yakıyor", score: "Hassas" }
    ]
  },
  {
    question: "5. Cildinde en sık hangi sorunla karşılaşıyorsun?",
    options: [
      { label: "Siyah nokta ve akne", desc: "Gözenek tıkanıklığı ve parlama", score: "Yağlı" },
      { label: "İnce çizgiler ve matlık", desc: "Nemsizliğe bağlı solgun görünüm", score: "Kuru" },
      { label: "Dengesiz nem ve parlama", desc: "Hem kuruluk hem yağlanma aynı anda", score: "Karma" },
      { label: "Kızarıklık ve bariyer zayıflığı", desc: "Kaşıntı ve hassasiyet atakları", score: "Hassas" }
    ]
  },
  {
    question: "6. Gün içinde güneşe ne kadar maruz kalıyorsun?",
    options: [
      { label: "Sık sık dışarıdayım", desc: "Mat bitişli yüksek koruma şart", score: "Yağlı" },
      { label: "Orta düzeyde", desc: "Nemlendirici etkili güneş kremi arıyorum", score: "Kuru" },
      { label: "Çoğunlukla kapalı alandayım", desc: "Hafif dokulu günlük koruma yeterli", score: "Karma" },
      { label: "Güneş cildimi hemen kızartıyor", desc: "Yatıştırıcı mineral/hassas koruma gerek", score: "Hassas" }
    ]
  },
  {
    question: "7. Makyaj veya renkli kozmetikte hangi bitişi seversin?",
    options: [
      { label: "Kadifemsi ve mat", desc: "Gün boyu parlama yapmayan görünüm", score: "Yağlı" },
      { label: "Islak ve ışıltılı (Dewy)", desc: "Cildi nemli ve canlı gösteren bitiş", score: "Kuru" },
      { label: "Doğal saten bitiş", desc: "Ne çok mat ne çok parlak dengeli yapı", score: "Karma" },
      { label: "Çok hafif, nefes alan yapı", desc: "Cildi yormayan temiz içerikler", score: "Hassas" }
    ]
  },
  {
    question: "8. Cilt bakımında birincil önceliğin nedir?",
    options: [
      { label: "Gözenek ve sebum kontrolü", desc: "Arınmış ve pürüzsüz bir cilt", score: "Yağlı" },
      { label: "Derinlemesine nem ve dolgunluk", desc: "Yumuşacık ve esnek bir cilt dokusu", score: "Kuru" },
      { label: "Bölgesel dengeleme", desc: "Tüm yüzde eşit ve sağlıklı görünüm", score: "Karma" },
      { label: "Bariyer onarımı ve yatıştırma", desc: "Sakin, güçlü ve konforlu bir cilt", score: "Hassas" }
    ]
  }
];

const skinProfiles = {
  "Yağlı": {
    title: "Tespit Edilen Cilt Tipin: Yağlı & Akneye Eğilimli Cilt",
    desc: "Cildin gün içinde fazla sebum üretiyor. Gözeneklerini tıkamayan su bazlı, Niacinamide ve Çinko içerikli matlaştırıcı ürünler cildinle mükemmel uyum sağlar."
  },
  "Kuru": {
    title: "Tespit Edilen Cilt Tipin: Kuru & Neme İhtiyaç Duyan Cilt",
    desc: "Cilt bariyerinin lipit ve su desteğine ihtiyacı var. Seramid, Hyaluronik Asit ve Skualen içeren yoğun nemlendirici formüller cildine ışıltısını geri kazandırır."
  },
  "Karma": {
    title: "Tespit Edilen Cilt Tipin: Karma Cilt",
    desc: "T bölgen yağlanmaya meyilliyken yanakların daha kuru veya normal yapıda. Hem nem veren hem de ağırlık yapmayan dengeleyici ürünler senin için en ideal seçim."
  },
  "Hassas": {
    title: "Tespit Edilen Cilt Tipin: Hassas & Kızarıklığa Eğilimli Cilt",
    desc: "Cildin dış etkenlere karşı hızlı tepki veriyor. Centella Asiatica (Cica), Panthenol ve Seramid içeren yatıştırıcı, bariyer güçlendirici formülleri tercih etmelisin."
  }
};

// UYGULAMA DURUMU (LOCALSTORAGE DESTEKLİ)
let state = {
  cart: JSON.parse(localStorage.getItem("sylora_cart")) || [],
  favorites: JSON.parse(localStorage.getItem("sylora_favs")) || [],
  compareIds: JSON.parse(localStorage.getItem("sylora_compare")) || [1, 2],
  orders: JSON.parse(localStorage.getItem("sylora_orders")) || [],
  user: JSON.parse(localStorage.getItem("sylora_user")) || null,
  selectedCategory: "Tümü",
  selectedSkinType: "Tümü",
  searchQuery: "",
  sortBy: "featured",
  currentStep: 0,
  answers: Array(quizQuestions.length).fill(null),
  detectedSkinType: null,
  activeDrawerTab: "cart"
};

function saveState() {
  localStorage.setItem("sylora_cart", JSON.stringify(state.cart));
  localStorage.setItem("sylora_favs", JSON.stringify(state.favorites));
  localStorage.setItem("sylora_compare", JSON.stringify(state.compareIds));
  localStorage.setItem("sylora_orders", JSON.stringify(state.orders));
  localStorage.setItem("sylora_user", JSON.stringify(state.user));
}

// SAYFA YÜKLENDİĞİNDE BAŞLAT
document.addEventListener("DOMContentLoaded", () => {
  renderQuizStep();
  renderProducts();
  populateCompareSelect();
  renderCompareTable();
  updateBadges();
  updateAuthUI();
});

// TOAST BİLDİRİM
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

// ==========================================
// 1. AKILLI CİLT ANALİZİ (8 SORU)
// ==========================================
function renderQuizStep() {
  const q = quizQuestions[state.currentStep];
  document.getElementById("quizStepText").textContent = `Soru ${state.currentStep + 1} / ${quizQuestions.length}`;
  const pct = Math.round(((state.currentStep + 1) / quizQuestions.length) * 100);
  document.getElementById("quizPercentText").textContent = `%${pct} Tamamlandı`;
  document.getElementById("quizProgressBar").style.width = `${pct}%`;
  document.getElementById("quizQuestion").textContent = q.question;

  const optionsEl = document.getElementById("quizOptions");
  optionsEl.innerHTML = q.options
    .map((opt, idx) => {
      const selected = state.answers[state.currentStep] === opt.score ? "selected" : "";
      return `
        <button class="quiz-option-btn ${selected}" onclick="selectQuizOption('${opt.score}')">
          <strong>${opt.label}</strong>
          <span>${opt.desc}</span>
        </button>
      `;
    })
    .join("");

  document.getElementById("prevQuestionBtn").disabled = state.currentStep === 0;
  const nextBtn = document.getElementById("nextQuestionBtn");
  nextBtn.innerHTML =
    state.currentStep === quizQuestions.length - 1
      ? 'Analizi Tamamla <i class="fa-solid fa-wand-magic-sparkles"></i>'
      : 'Sonraki →';
}

function selectQuizOption(score) {
  state.answers[state.currentStep] = score;
  renderQuizStep();
}

function prevQuestion() {
  if (state.currentStep > 0) {
    state.currentStep--;
    renderQuizStep();
  }
}

function nextQuestion() {
  if (!state.answers[state.currentStep]) {
    showToast("Lütfen devam etmek için bir seçenek işaretle 🌸");
    return;
  }
  if (state.currentStep < quizQuestions.length - 1) {
    state.currentStep++;
    renderQuizStep();
  } else {
    finishSkinAnalysis();
  }
}

function finishSkinAnalysis() {
  const counts = {};
  state.answers.forEach((ans) => {
    counts[ans] = (counts[ans] || 0) + 1;
  });

  let bestType = "Karma";
  let maxCount = 0;
  for (const [type, count] of Object.entries(counts)) {
    if (count > maxCount) {
      maxCount = count;
      bestType = type;
    }
  }

  state.detectedSkinType = bestType;
  const profile = skinProfiles[bestType];

  document.getElementById("quizContainer").classList.add("hidden");
  document.getElementById("analysisResultContainer").classList.remove("hidden");
  document.getElementById("detectedSkinTitle").textContent = profile.title;
  document.getElementById("detectedSkinDesc").textContent = profile.desc;

  const matchedProducts = productsData.filter((p) => p.skinTypes.includes(bestType)).slice(0, 4);
  const recGrid = document.getElementById("recommendedProductsGrid");
  recGrid.innerHTML = matchedProducts.map((p) => createProductCardHTML(p)).join("");

  showToast(`Cilt analizin tamamlandı: ${bestType} Cilt ✨`);
}

function restartQuiz() {
  state.currentStep = 0;
  state.answers = Array(quizQuestions.length).fill(null);
  document.getElementById("analysisResultContainer").classList.add("hidden");
  document.getElementById("quizContainer").classList.remove("hidden");
  renderQuizStep();
}

function applySkinFilterToCatalog() {
  if (!state.detectedSkinType) return;
  state.selectedSkinType = state.detectedSkinType;
  document.getElementById("skinTypeFilter").value = state.detectedSkinType;
  renderProducts();
  document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
  showToast(`${state.detectedSkinType} cilt tipine uygun ürünler filtrelendi`);
}

// ==========================================
// 2. ÜRÜN KATALOĞU, FİLTRELEME & ARAMA
// ==========================================
function createProductCardHTML(product) {
  const isFav = state.favorites.includes(product.id);
  const isCompared = state.compareIds.includes(product.id);

  return `
    <div class="product-card">
      <div class="product-img-wrap" onclick="openProductDetail(${product.id})">
        <span class="skin-tag-badge">${product.skinTypes.slice(0, 2).join(" / ")}</span>
        <button class="card-fav-btn ${isFav ? "active" : ""}" onclick="event.stopPropagation(); toggleFavorite(${product.id})" title="Favorilere Ekle">
          <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
        </button>
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="product-body">
        <span class="product-cat">${product.category}</span>
        <h3 class="product-title" onclick="openProductDetail(${product.id})">${product.name}</h3>
        <div class="product-meta">
          <span><i class="fa-solid fa-star" style="color:#e09f3e"></i> ${product.rating}</span>
          <span>${product.skinTypes.length === 5 ? "Tüm Ciltler" : product.skinTypes.join(", ")}</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">${product.price} TL</span>
        </div>
        <div class="product-card-actions">
          <button class="btn-add-cart" onclick="addToCart(${product.id})">
            <i class="fa-solid fa-bag-shopping"></i> Sepete Ekle
          </button>
          <button class="btn-compare-mini ${isCompared ? "active" : ""}" onclick="toggleCompare(${product.id})" title="Karşılaştır">
            <i class="fa-solid fa-scale-balanced"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderProducts() {
  let filtered = productsData.filter((p) => {
    const catMatch = state.selectedCategory === "Tümü" || p.category === state.selectedCategory;
    const skinMatch = state.selectedSkinType === "Tümü" || p.skinTypes.includes(state.selectedSkinType);
    const q = state.searchQuery.toLowerCase().trim();
    const searchMatch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.ingredients.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return catMatch && skinMatch && searchMatch;
  });

  if (state.sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (state.sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (state.sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById("productsGrid");
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:30px; color:var(--text-muted);">Aradığınız kriterlere uygun ürün bulunamadı.</p>`;
  } else {
    grid.innerHTML = filtered.map((p) => createProductCardHTML(p)).join("");
  }

  document.getElementById("activeFilterSummary").textContent =
    `Kategori: ${state.selectedCategory} | Cilt Tipi: ${state.selectedSkinType} (${filtered.length} ürün)`;
}

function filterByCategory(category) {
  state.selectedCategory = category;
  document.querySelectorAll(".cat-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.textContent === category);
  });
  renderProducts();
  document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
}

function applyFilters() {
  state.selectedSkinType = document.getElementById("skinTypeFilter").value;
  state.sortBy = document.getElementById("sortSelect").value;
  renderProducts();
}

function handleSearch(value) {
  state.searchQuery = value;
  renderProducts();
}

function resetAllFilters() {
  state.selectedCategory = "Tümü";
  state.selectedSkinType = "Tümü";
  state.searchQuery = "";
  document.getElementById("searchInput").value = "";
  document.getElementById("skinTypeFilter").value = "Tümü";
  filterByCategory("Tümü");
}

// ==========================================
// 3. KARŞILAŞTIRMA TABLOSU
// ==========================================
function populateCompareSelect() {
  const sel = document.getElementById("compareProductSelect");
  sel.innerHTML =
    `<option value="">+ Karşılaştırmak için ürün seç...</option>` +
    productsData.map((p) => `<option value="${p.id}">${p.name} (${p.price} TL)</option>`).join("");
}

function toggleCompare(id) {
  if (state.compareIds.includes(id)) {
    state.compareIds = state.compareIds.filter((item) => item !== id);
    showToast("Ürün karşılaştırma listesinden çıkarıldı");
  } else {
    if (state.compareIds.length >= 3) {
      showToast("Aynı anda en fazla 3 ürün karşılaştırabilirsin");
      return;
    }
    state.compareIds.push(id);
    showToast("Ürün karşılaştırma tablosuna eklendi");
  }
  saveState();
  updateBadges();
  renderProducts();
  renderCompareTable();
}

function addCompareFromSelect(val) {
  if (!val) return;
  toggleCompare(Number(val));
  document.getElementById("compareProductSelect").value = "";
}

function clearCompareList() {
  state.compareIds = [];
  saveState();
  updateBadges();
  renderProducts();
  renderCompareTable();
}

function renderCompareTable() {
  const wrapper = document.getElementById("compareTableWrapper");
  const items = productsData.filter((p) => state.compareIds.includes(p.id));

  if (items.length === 0) {
    wrapper.innerHTML = `<p style="text-align:center; padding:24px; color:var(--text-muted);">Karşılaştırmak için yukarıdan ürün seçin veya ürün kartlarındaki <i class="fa-solid fa-scale-balanced"></i> simgesine tıklayın.</p>`;
    return;
  }

  wrapper.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          ${items
            .map(
              (p) => `
            <th>
              <img src="${p.image}" alt="${p.name}" class="compare-prod-img" /><br/>
              <strong>${p.name}</strong>
            </th>
          `
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Fiyat</td>
          ${items.map((p) => `<td><strong style="color:var(--dusty-rose-dark)">${p.price} TL</strong></td>`).join("")}
        </tr>
        <tr>
          <td>Kategori</td>
          ${items.map((p) => `<td>${p.category}</td>`).join("")}
        </tr>
        <tr>
          <td>Uygun Cilt Tipi</td>
          ${items.map((p) => `<td>${p.skinTypes.join(", ")}</td>`).join("")}
        </tr>
        <tr>
          <td>Öne Çıkan İçerikler</td>
          ${items.map((p) => `<td>${p.ingredients}</td>`).join("")}
        </tr>
        <tr>
          <td>Cilde Etkisi</td>
          ${items.map((p) => `<td>${p.benefit}</td>`).join("")}
        </tr>
        <tr>
          <td>İşlem</td>
          ${items
            .map(
              (p) => `
            <td>
              <button class="btn-add-cart" onclick="addToCart(${p.id})">Sepete Ekle</button>
              <button class="btn-small-rose" style="margin-left:6px" onclick="toggleCompare(${p.id})">Çıkar</button>
            </td>
          `
            )
            .join("")}
        </tr>
      </tbody>
    </table>
  `;
}

// ==========================================
// 4. SEPET, FAVORİLER VE ÖDEME SÜRECİ
// ==========================================
function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveState();
  updateBadges();
  renderDrawerContent();
  showToast("Ürün sepetine eklendi 🛍️");
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveState();
  updateBadges();
  renderDrawerContent();
}

function toggleFavorite(productId) {
  if (state.favorites.includes(productId)) {
    state.favorites = state.favorites.filter((id) => id !== productId);
    showToast("Favorilerden çıkarıldı");
  } else {
    state.favorites.push(productId);
    showToast("Favorilere eklendi 💖");
  }
  saveState();
  updateBadges();
  renderProducts();
  renderDrawerContent();
}

function updateBadges() {
  const totalCartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalCartQty;
  document.getElementById("drawerCartCount").textContent = totalCartQty;
  document.getElementById("favCount").textContent = state.favorites.length;
  document.getElementById("drawerFavCount").textContent = state.favorites.length;
  document.getElementById("compareNavCount").textContent = state.compareIds.length;
  document.getElementById("orderBadgeCount").textContent = state.orders.length;
}

function openDrawer(tab = "cart") {
  state.activeDrawerTab = tab;
  document.getElementById("drawerBackdrop").classList.add("open");
  document.getElementById("sideDrawer").classList.add("open");
  switchDrawerTab(tab);
}

function closeDrawer() {
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("sideDrawer").classList.remove("open");
}

function switchDrawerTab(tab) {
  state.activeDrawerTab = tab;
  document.getElementById("tabCartBtn").classList.toggle("active", tab === "cart");
  document.getElementById("tabFavBtn").classList.toggle("active", tab === "favorites");
  document.getElementById("drawerFooter").style.display = tab === "cart" ? "block" : "none";
  renderDrawerContent();
}

function renderDrawerContent() {
  const body = document.getElementById("drawerBody");

  if (state.activeDrawerTab === "cart") {
    if (state.cart.length === 0) {
      body.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:40px;">Sepetin şu an boş. Cildine uygun ürünleri keşfetmeye başla!</p>`;
      document.getElementById("cartSubtotal").textContent = "0 TL";
      document.getElementById("cartTotal").textContent = "0 TL";
      return;
    }

    let subtotal = 0;
    body.innerHTML = state.cart
      .map((item) => {
        const product = productsData.find((p) => p.id === item.id);
        subtotal += product.price * item.qty;
        return `
          <div class="drawer-item">
            <img src="${product.image}" alt="${product.name}" />
            <div class="drawer-item-info">
              <h4>${product.name}</h4>
              <span style="color:var(--dusty-rose-dark); font-weight:700;">${product.price * item.qty} TL</span>
              <div class="qty-controls">
                <button class="qty-btn" onclick="updateCartQty(${product.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateCartQty(${product.id}, 1)">+</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const shipping = subtotal >= 250 ? 0 : 39;
    const total = subtotal + shipping;
    document.getElementById("cartSubtotal").textContent = `${subtotal} TL`;
    document.getElementById("cartShipping").textContent = shipping === 0 ? "Ücretsiz" : `${shipping} TL`;
    document.getElementById("cartTotal").textContent = `${total} TL`;
  } else {
    if (state.favorites.length === 0) {
      body.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:40px;">Henüz favori ürünün bulunmuyor.</p>`;
      return;
    }

    body.innerHTML = state.favorites
      .map((id) => {
        const p = productsData.find((prod) => prod.id === id);
        return `
          <div class="drawer-item">
            <img src="${p.image}" alt="${p.name}" />
            <div class="drawer-item-info">
              <h4>${p.name}</h4>
              <span style="color:var(--dusty-rose-dark); font-weight:700;">${p.price} TL</span>
              <div style="margin-top:6px; display:flex; gap:8px;">
                <button class="btn-small-rose" onclick="addToCart(${p.id})">Sepete Ekle</button>
                <button class="btn-small-rose" onclick="toggleFavorite(${p.id})">Kaldır</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }
}

// ÖDEME ADIMI VE SİPARİŞ OLUŞTURMA
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Ödeme yapmak için sepetine ürün eklemelisin");
    return;
  }
  closeDrawer();
  const totalText = document.getElementById("cartTotal").textContent;
  document.getElementById("checkoutFinalAmount").textContent = totalText;
  if (state.user) {
    document.getElementById("checkoutName").value = state.user.name;
  }
  document.getElementById("checkoutModal").classList.add("open");
}

function closeCheckoutModal() {
  document.getElementById("checkoutModal").classList.remove("open");
}

function submitOrder(e) {
  e.preventDefault();

  const itemsSnapshot = state.cart.map((c) => {
    const prod = productsData.find((p) => p.id === c.id);
    return { name: prod.name, qty: c.qty, price: prod.price };
  });

  const newOrder = {
    orderNo: "SYL-" + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }),
    customer: document.getElementById("checkoutName").value,
    address: document.getElementById("checkoutAddress").value,
    total: document.getElementById("checkoutFinalAmount").textContent,
    status: "Sipariş Alındı & Hazırlanıyor",
    items: itemsSnapshot
  };

  state.orders.unshift(newOrder);
  state.cart = [];
  saveState();
  updateBadges();
  renderDrawerContent();
  closeCheckoutModal();
  e.target.reset();

  showToast(`Siparişin onaylandı! (${newOrder.orderNo}) 🎉`);
  openOrdersModal();
}

// SİPARİŞLERİM MODALI
function openOrdersModal() {
  const container = document.getElementById("ordersListContainer");
  if (state.orders.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:24px; color:var(--text-muted);">Henüz verilmiş bir siparişin bulunmuyor.</p>`;
  } else {
    container.innerHTML = state.orders
      .map(
        (ord) => `
        <div class="order-card">
          <div class="order-card-top">
            <strong>Sipariş No: ${ord.orderNo}</strong>
            <span class="order-status">${ord.status}</span>
          </div>
          <p style="font-size:0.83rem; color:var(--text-muted); margin-bottom:8px;">
            Tarih: ${ord.date} • Teslimat: ${ord.customer}
          </p>
          <ul style="padding-left:18px; font-size:0.88rem; margin-bottom:8px;">
            ${ord.items.map((i) => `<li>${i.name} (${i.qty} adet) - ${i.price * i.qty} TL</li>`).join("")}
          </ul>
          <div style="text-align:right; font-weight:700; color:var(--dusty-rose-dark);">
            Toplam: ${ord.total}
          </div>
        </div>
      `
      )
      .join("");
  }
  document.getElementById("ordersModal").classList.add("open");
}

function closeOrdersModal() {
  document.getElementById("ordersModal").classList.remove("open");
}

// ==========================================
// 5. GİRİŞ YAP / HESAP YÖNETİMİ
// ==========================================

const db = window.supabase.createClient(
  "https://yotezrumqfllntmizpgu.supabase.co",   // kendi Project URL'n
  "sb_publishable_uftAVjpP3tFgUa9VmzhFIA_JihcsRek"           // kendi publishable anahtarın
);
let kayitModu = false;

db.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") document.getElementById("resetModal").classList.add("open");
  const u = session?.user;
  state.user = u
    ? {
        name: u.user_metadata?.full_name || u.user_metadata?.name || u.email.split("@")[0],
        email: u.email
      }
    : null;
  saveState();
  updateAuthUI();
});

async function googleIleGiris() {
  const { error } = await db.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin }
  });
  if (error) showToast(error.message);
}

async function handleAuthClick() {
  if (!state.user) {
    document.getElementById("authModal").classList.add("open");
    return;
  }
  if (confirm(`${state.user.name} hesabından çıkış yapmak istiyor musun?`)) {
    await db.auth.signOut();
    showToast("Çıkış yapıldı");
  }
}

function closeAuthModal() {
  document.getElementById("authModal").classList.remove("open");
}

function toggleAuthMode() {
  kayitModu = !kayitModu;
  document.getElementById("forgotWrap").style.display = kayitModu ? "none" : "block";
  document.getElementById("loginNameGroup").style.display = kayitModu ? "block" : "none";
  document.getElementById("loginName").required = kayitModu;
  document.getElementById("authTitle").textContent = kayitModu ? "Sylora Hesabı Oluştur" : "Sylora Hesabına Giriş Yap";
  document.getElementById("authSubmitBtn").textContent = kayitModu ? "Kayıt Ol" : "Giriş Yap";
  document.getElementById("authToggleLink").textContent = kayitModu ? "Hesabın var mı? Giriş yap" : "Hesabın yok mu? Kayıt ol";
}

async function submitLogin(e) {
  e.preventDefault();
  const name = document.getElementById("loginName").value.trim();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const { data, error } = kayitModu
    ? await db.auth.signUp({
        email,
        password,
        options: { data: { full_name: name }, emailRedirectTo: window.location.origin }
      })
    : await db.auth.signInWithPassword({ email, password });

  if (error) {
    showToast(hataCevir(error.message));
    return;
  }
  closeAuthModal();
  showToast(data.session ? "Hoş geldin! 🌸" : "E-postana gelen onay bağlantısına tıkla");
}

function updateAuthUI() {
  const btnText = document.getElementById("authBtnText");
  btnText.textContent = state.user ? state.user.name.split(" ")[0] : "Giriş Yap";
}

// ==========================================
// 6. ÜRÜN DETAY MODALI
// ==========================================
function openProductDetail(id) {
  const p = productsData.find((item) => item.id === id);
  if (!p) return;
  document.getElementById("productDetailContent").innerHTML = `
    <div class="modal-header">
      <h3>${p.name}</h3>
      <button class="close-modal-btn" onclick="closeProductDetail()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <img src="${p.image}" alt="${p.name}" style="width:100%; height:260px; object-fit:cover; border-radius:16px; margin-bottom:16px;" />
    <p style="margin-bottom:8px;"><strong>Kategori:</strong> ${p.category}</p>
    <p style="margin-bottom:8px;"><strong>Uygun Cilt Tipleri:</strong> ${p.skinTypes.join(", ")}</p>
    <p style="margin-bottom:8px;"><strong>Aktif İçerikler:</strong> ${p.ingredients}</p>
    <p style="margin-bottom:16px; color:var(--text-muted);">${p.benefit}</p>
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <strong style="font-size:1.4rem; color:var(--dusty-rose-dark);">${p.price} TL</strong>
      <button class="btn-primary-rose" onclick="addToCart(${p.id}); closeProductDetail();">Sepete Ekle</button>
    </div>
  `;
  document.getElementById("productDetailModal").classList.add("open");
}

function closeProductDetail() {
  document.getElementById("productDetailModal").classList.remove("open");
}
// ==========================================
// 7. SİPARİŞLERİ SUPABASE'E KAYDET
// ==========================================
async function submitOrder(e) {
  e.preventDefault();
  const form = e.target;

  if (!state.user) {
    closeCheckoutModal();
    handleAuthClick();
    showToast("Sipariş için önce giriş yap");
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;

  const newOrder = {
    orderNo: "SYL-" + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }),
    customer: document.getElementById("checkoutName").value,
    address: document.getElementById("checkoutAddress").value,
    total: document.getElementById("checkoutFinalAmount").textContent,
    status: "Sipariş Alındı & Hazırlanıyor",
    items: state.cart.map((c) => {
      const prod = productsData.find((p) => p.id === c.id);
      return { name: prod.name, qty: c.qty, price: prod.price };
    })
  };

  const { error } = await db.from("orders").insert({ data: newOrder });
  button.disabled = false;

  if (error) {
    showToast("Sipariş kaydedilemedi: " + error.message);
    return;
  }

  state.orders.unshift(newOrder);
  state.cart = [];
  saveState();
  updateBadges();
  renderDrawerContent();
  closeCheckoutModal();
  form.reset();
  showToast(`Siparişin onaylandı! (${newOrder.orderNo}) 🎉`);
  openOrdersModal();
}

async function siparisleriYukle() {
  const { data: { session } } = await db.auth.getSession();

  if (!session) {
    state.orders = [];
  } else {
    const { data, error } = await db
      .from("orders")
      .select("data")
      .order("created_at", { ascending: false });
    if (error) return;
    state.orders = data.map((row) => row.data);
  }

  saveState();
  updateBadges();
}

db.auth.onAuthStateChange(() => setTimeout(siparisleriYukle, 0));
// ==========================================
// 8. SEPET VE FAVORİLERİ SUPABASE'E KAYDET
// ==========================================
var yuklenenKullanici = null;
var kayitSirasi = Promise.resolve();

function saveState() {
  localStorage.setItem("sylora_cart", JSON.stringify(state.cart));
  localStorage.setItem("sylora_favs", JSON.stringify(state.favorites));
  localStorage.setItem("sylora_compare", JSON.stringify(state.compareIds));
  localStorage.setItem("sylora_orders", JSON.stringify(state.orders));
  localStorage.setItem("sylora_user", JSON.stringify(state.user));

  if (!yuklenenKullanici) return;
  const satir = JSON.parse(JSON.stringify({
    user_id: yuklenenKullanici,
    cart: state.cart,
    favorites: state.favorites
  }));
  kayitSirasi = kayitSirasi.then(async () => {
    const { error } = await db.from("user_state").upsert(satir);
    if (error) console.error(error.message);
  });
}

function ekraniYenile() {
  updateBadges();
  renderProducts();
  renderDrawerContent();
}

db.auth.onAuthStateChange((event, session) => {
  setTimeout(async () => {
    if (event === "SIGNED_OUT") {
      yuklenenKullanici = null;
      state.cart = [];
      state.favorites = [];
      saveState();
      ekraniYenile();
      return;
    }

    const id = session?.user.id;
    if (!id || id === yuklenenKullanici) return;

    const { data, error } = await db.from("user_state").select("cart, favorites").maybeSingle();
    if (error) return console.error(error.message);

    yuklenenKullanici = id;
    if (data) {
      state.cart = data.cart;
      state.favorites = data.favorites;
    }
    saveState();
    ekraniYenile();
  }, 0);
});
function hataCevir(msg) {
  const map = {
    "Invalid login credentials": "E-posta veya şifre hatalı",
    "Email not confirmed": "E-posta adresin henüz doğrulanmadı",
    "User already registered": "Bu e-posta ile zaten bir hesap var",
    "Signups not allowed for this instance": "Kayıtlar şu an kapalı"
  };
  if (msg.includes("at least 6")) return "Şifre en az 6 karakter olmalı";
  return map[msg] || msg;
}

async function sifremiUnuttum() {
  const email = document.getElementById("loginEmail").value.trim();
  if (!email) { showToast("Önce e-posta adresini yaz"); return; }
  const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
  showToast(error ? hataCevir(error.message) : "Şifre sıfırlama bağlantısı e-postana gönderildi");
}

async function yeniSifreKaydet(e) {
  e.preventDefault();
  const { error } = await db.auth.updateUser({ password: document.getElementById("newPassword").value });
  if (error) { showToast(hataCevir(error.message)); return; }
  document.getElementById("resetModal").classList.remove("open");
  showToast("Şifren güncellendi 🌸");
}