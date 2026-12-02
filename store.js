
const products = [
  {"id":20,"name":"کیف هفتی پتینه صورتی","category":"bag","price":null,"colors":["صورتی"],"swatches":["#e8b7c5"],"stock":null,"dimensions":"اعلام نشده","image":"assets/pink-patina-bag.webp","badge":"","real":true},
  {"id":19,"name":"کفش دورمچی تور گلدوزی مرواریدی","category":"shoe","price":null,"colors":["مشکی","سفید"],"swatches":["#171717","#faf9f6"],"sizes":[],"heel":"۵ تا ۷ سانتی‌متر","embellishment":"گلدوزی مرواریدی کار دست","stock":null,"dimensions":"اعلام نشده","image":"assets/embroidered-pearl.webp","badge":"","real":true},
  {"id":18,"name":"صندل طبی چرمی لژدار با دو نوار پیچ نگینی","category":"shoe","price":null,"colors":["سفید","مشکی"],"swatches":["#faf9f6","#171717"],"sizes":[],"platform":"اعلام نشده","stock":null,"dimensions":"اعلام نشده","image":"assets/twisted-rhinestone-platform.webp","badge":"","real":true},
  {"id":17,"name":"صندل طبی چرمی لژدار با دو نوار نگینی پهن","category":"shoe","price":null,"colors":["سفید","مشکی"],"swatches":["#faf9f6","#171717"],"sizes":[],"platform":"۱۰ و ۱۳ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/rhinestone-platform.webp","badge":"","real":true},
  {"id":16,"name":"کفش مجلسی دانتل دورمچی","category":"shoe","price":null,"colors":["سفید","کرم"],"swatches":["#faf9f6","#e7d8bd"],"sizes":[],"heel":"۵ تا ۷ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/lace-ankle-strap.webp","badge":"","real":true},
  {"id":15,"name":"صندل دورمچی نگینی پشت‌زیپ‌دار با پاشنهٔ شیشه‌ای","category":"shoe","price":null,"colors":["سفید","مشکی","نقره‌ای"],"swatches":["#faf9f6","#171717","#c0c0c0"],"sizes":["۳۶","۳۷","۳۸","۳۹","۴۰","۴۱"],"heel":"۸ تا ۱۰ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/ankle-zip-glass-heel.webp","badge":"","real":true},
  {"id":14,"name":"کفش کلاسیک طلقی نوارنگینی با پاشنهٔ شیشه‌ای","category":"shoe","price":null,"colors":["۳ رنگ (نام رنگ‌ها اعلام نشده)"],"swatches":[],"sizes":["۳۶","۳۷","۳۸","۳۹","۴۰","۴۱"],"heel":"۱۰ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/crystal-trim-classic.webp","badge":"","real":true},
  {"id":13,"name":"کفش فنری نوارنگینی با پاشنهٔ پهن","category":"shoe","price":null,"colors":["مشکی","رزگلد","نقره‌ای","سفید"],"swatches":["#171717","#c58e79","#c0c0c0","#faf9f6"],"sizes":[],"heel":"۵ تا ۷ سانتی‌متر","spring":"خارجی","stock":null,"dimensions":"اعلام نشده","image":"assets/spiral-rhinestone-heel.webp","badge":"","real":true},
  {"id":12,"name":"صندل پاوسط طلقی پاپیونی با پاشنهٔ شیشه‌ای","category":"shoe","price":null,"colors":["سفید","مشکی"],"swatches":["#faf9f6","#171717"],"sizes":[],"heel":"اعلام نشده","stock":null,"dimensions":"اعلام نشده","image":"assets/clear-heel-bow-sandal.webp","badge":"","real":true},
  {"id":11,"name":"صندل ضربدری تک‌نگین دورمچی","category":"shoe","price":null,"colors":["مشکی","کرم","سفید"],"swatches":["#171717","#e7d8bd","#faf9f6"],"sizes":[],"heel":"۵ تا ۷ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/crisscross-ankle-sandal.webp","badge":"","real":true},
  {"id":10,"name":"کفش دانتل طرح‌دار پاوسط نگینی","category":"shoe","price":null,"colors":["کرم","مشکی"],"swatches":["#e2d6c2","#19191e"],"sizes":[],"heel":"۵ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/patterned-lace-mule.webp","badge":"","real":true},
  {"id":9,"name":"کفش ورنی کلاسیک بغل‌باز طرح YSL","category":"shoe","price":null,"colors":["مشکی"],"swatches":["#171717"],"soleColor":"قرمز","sizes":[],"heel":"اعلام نشده","stock":null,"dimensions":"اعلام نشده","image":"assets/ysl-style-patent.webp","badge":"","real":true},
  {"id":8,"name":"کفش پشت‌زیپ‌دار با نوار نگینی","category":"shoe","price":null,"colors":["سفید","مشکی"],"swatches":["#faf9f6","#171717"],"sizes":[],"heel":"۵ تا ۷ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/rhinestone-back-zip.webp","badge":"","real":true},
  {"id":7,"name":"صندل سه‌نوار نگینی دورمچی","category":"shoe","price":null,"colors":["سفید","مشکی","کالباسی","نقره‌ای"],"swatches":["#faf9f6","#171717","#d6a59c","#c0c0c0"],"sizes":[],"heel":"۵ تا ۷ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/three-band-rhinestone.webp","badge":"","real":true},
  {"id":6,"name":"کفش دانتل تور شکوفه دورمچی","category":"shoe","price":null,"colors":["سفید"],"swatches":["#faf9f6"],"sizes":[],"heel":"۵ تا ۷ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/blossom-lace.webp","badge":"","real":true},
  {"id":5,"name":"کفش ورنی کلاسیک لودشکا نوک‌تیز فلزی","category":"shoe","price":3150000,"colors":["قرمز","آبی روشن","آبی درخشان","سرمه‌ای","زرشکی","مشکی"],"swatches":["#c8162c","#8dc9f3","#009be5","#16315c","#791a32","#151515"],"sizes":[],"heel":"۸ تا ۱۰ سانتی‌متر","stock":null,"dimensions":"اعلام نشده","image":"assets/lodoshka-classic.webp","badge":"","real":true}
];

const stockLabel = stock => stock === null ? "استعلام موجودی" : stock ? "موجود" : "ناموجود";
const priceLabel = price => price == null ? "استعلام قیمت" : new Intl.NumberFormat("fa-IR").format(price) + " تومان";
const toman = price => price == null ? "نیازمند استعلام قیمت" : new Intl.NumberFormat("fa-IR").format(price) + " تومان";
const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const categoryLabel = product => product.category === "bag" ? "کیف مجلسی" : "کفش مجلسی";
const phoneForWhatsApp = "989121997116";

let cart = [];
let favorites = new Set();
let currentFilter = "all";
let searchTerm = "";
let sortMode = "newest";
let favoritesOnly = false;

try {
  const savedCart = JSON.parse(localStorage.getItem("maryamCart") || "[]");
  cart = Array.isArray(savedCart) ? savedCart.filter(item => item && item.name) : [];
} catch {}
try {
  const savedFavorites = JSON.parse(localStorage.getItem("maryamFavorites") || "[]");
  favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites.map(Number) : []);
} catch {}

function saveFavorites() {
  try { localStorage.setItem("maryamFavorites", JSON.stringify(Array.from(favorites))); } catch {}
  updateFavoriteCount();
}

function updateFavoriteCount() {
  const count = document.getElementById("wishlistCount");
  if (count) count.textContent = new Intl.NumberFormat("fa-IR").format(favorites.size);
  const toggle = document.getElementById("wishlistToggle");
  if (toggle) {
    toggle.classList.toggle("active", favoritesOnly);
    toggle.setAttribute("aria-pressed", String(favoritesOnly));
  }
}

function toggleFavorite(id) {
  id = Number(id);
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  saveFavorites();
  render();
  const detailButton = document.getElementById("detailFavorite");
  if (detailButton) {
    const active = favorites.has(id);
    detailButton.classList.toggle("is-favorite", active);
    detailButton.setAttribute("aria-pressed", String(active));
    detailButton.textContent = active ? "♥ در علاقه‌مندی‌های شما" : "♡ افزودن به علاقه‌مندی‌ها";
  }
}

function render() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  let list = products.filter(product => {
    const matchesCategory = currentFilter === "all" || product.category === currentFilter;
    const matchesFavorite = !favoritesOnly || favorites.has(product.id);
    const searchable = [product.name, categoryLabel(product), ...(product.colors || []), product.heel || "", product.platform || ""].join(" ").toLocaleLowerCase("fa");
    const matchesSearch = !searchTerm || searchable.includes(searchTerm);
    return matchesCategory && matchesFavorite && matchesSearch;
  });

  list.sort((a, b) => {
    if (sortMode === "price-asc") return (a.price == null ? Number.MAX_SAFE_INTEGER : a.price) - (b.price == null ? Number.MAX_SAFE_INTEGER : b.price);
    if (sortMode === "price-desc") return (b.price == null ? -1 : b.price) - (a.price == null ? -1 : a.price);
    if (sortMode === "name") return a.name.localeCompare(b.name, "fa");
    return b.id - a.id;
  });

  const resultCount = document.getElementById("resultCount");
  if (resultCount) resultCount.textContent = new Intl.NumberFormat("fa-IR").format(list.length) + " محصول" + (favoritesOnly ? " در علاقه‌مندی‌ها" : "");

  grid.innerHTML = list.map(product => {
    const isFavorite = favorites.has(product.id);
    const stockClass = product.stock === false ? "out" : product.stock === true ? "in" : "unknown";
    const tag = product.stock === false ? "ناموجود" : product.badge ? esc(product.badge) : "";
    const swatches = (product.swatches || []).map((color, index) => '<span class="swatch" title="' + esc((product.colors || [])[index] || "") + '" style="background:' + esc(color) + '"></span>').join("");
    return '<article class="product">' +
      '<button class="favorite-card ' + (isFavorite ? "is-favorite" : "") + '" type="button" data-favorite="' + product.id + '" aria-label="' + (isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها") + '" aria-pressed="' + String(isFavorite) + '">' + (isFavorite ? "♥" : "♡") + '</button>' +
      '<a class="product-link" href="product.html?id=' + product.id + '">' +
        '<div class="photo"><img src="' + esc(product.image) + '" alt="' + esc(product.name) + '" loading="lazy">' + (tag ? '<span class="tag">' + tag + '</span>' : "") + '</div>' +
        '<div class="pbody"><h3>' + esc(product.name) + '</h3><div class="sub">' + categoryLabel(product) + '</div>' +
        '<div class="swatches">' + swatches + '</div>' +
        '<div class="price ' + (product.price == null ? "inquiry-price" : "") + '">' + priceLabel(product.price) + '</div>' +
        '<div class="pfoot"><span class="stock ' + stockClass + '">' + stockLabel(product.stock) + '</span><span class="details">مشخصات محصول ←</span></div></div>' +
      '</a></article>';
  }).join("") || '<div class="empty">' + (favoritesOnly ? "هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید." : "محصولی با این مشخصات پیدا نشد.") + '</div>';

  grid.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      toggleFavorite(button.dataset.favorite);
    });
  });
  updateFavoriteCount();
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    render();
  });
});

const searchInput = document.getElementById("searchInput");
if (searchInput) searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLocaleLowerCase("fa");
  render();
});

const sortSelect = document.getElementById("sortSelect");
if (sortSelect) sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  render();
});

const wishlistToggle = document.getElementById("wishlistToggle");
if (wishlistToggle) wishlistToggle.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  wishlistToggle.classList.toggle("active", favoritesOnly);
  wishlistToggle.setAttribute("aria-pressed", String(favoritesOnly));
  if (favoritesOnly) {
    currentFilter = "all";
    document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.filter === "all"));
  }
  render();
});

function showProduct(product) {
  document.title = product.name + " | کیف و کفش مریم";
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = product.name + "؛ مشاهده رنگ‌بندی، مشخصات و استعلام قیمت و موجودی از فروشگاه کیف و کفش مریم.";
  document.getElementById("modalImg").alt = product.name;
  document.getElementById("productKind").textContent = categoryLabel(product);
  document.getElementById("modalImg").src = product.image;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalPrice").textContent = priceLabel(product.price);

  const specs = [
    ["رنگ‌بندی", (product.colors || []).join("، ") || "برای استعلام پیام دهید"],
    ["وضعیت", stockLabel(product.stock)],
    ["ابعاد", product.dimensions || "اعلام نشده"]
  ];
  if (product.embellishment) specs.push(["تزیینات", product.embellishment]);
  if (product.spring) specs.push(["نوع فنر", product.spring]);
  if (product.soleColor) specs.push(["رنگ زیره", product.soleColor]);
  if (product.category === "shoe") {
    specs.push(["سایزبندی", (product.sizes || []).length ? product.sizes.join("، ") : "برای استعلام پیام دهید"]);
    specs.push([product.platform ? "ارتفاع لژ" : "قد پاشنه", product.platform || product.heel || "اعلام نشده"]);
  }
  document.getElementById("modalSpecs").innerHTML = specs.map(item => "<div><b>" + esc(item[0]) + "</b>" + esc(item[1]) + "</div>").join("");

  const variants = document.getElementById("variantFields");
  let fields = "";
  if ((product.colors || []).length) {
    fields += '<label for="colorSelect">انتخاب رنگ</label><select id="colorSelect">' + product.colors.map(color => '<option value="' + esc(color) + '">' + esc(color) + '</option>').join("") + '</select>';
  }
  if (product.category === "shoe" && (product.sizes || []).length) {
    fields += '<label for="sizeSelect">انتخاب سایز</label><select id="sizeSelect">' + product.sizes.map(size => '<option value="' + esc(size) + '">' + esc(size) + '</option>').join("") + '</select>';
  }
  if (!fields) fields = '<p class="muted">برای انتخاب رنگ یا سایز، لطفاً از فروشگاه استعلام بگیرید.</p>';
  variants.innerHTML = fields;

  const favoriteButton = document.getElementById("detailFavorite");
  if (favoriteButton) {
    const active = favorites.has(product.id);
    favoriteButton.classList.toggle("is-favorite", active);
    favoriteButton.setAttribute("aria-pressed", String(active));
    favoriteButton.textContent = active ? "♥ در علاقه‌مندی‌های شما" : "♡ افزودن به علاقه‌مندی‌ها";
    favoriteButton.onclick = () => toggleFavorite(product.id);
  }

  const addButton = document.getElementById("addBtn");
  addButton.disabled = product.stock === false;
  addButton.style.opacity = product.stock === false ? ".55" : "1";
  addButton.textContent = product.stock === false ? "ناموجود" : (product.stock === null || product.price == null ? "افزودن به سبد استعلام" : "افزودن به سبد خرید");
  addButton.onclick = () => {
    const colorSelect = document.getElementById("colorSelect");
    const sizeSelect = document.getElementById("sizeSelect");
    addToCart({
      productId: product.id,
      name: product.name,
      color: colorSelect ? colorSelect.value : "",
      size: sizeSelect ? sizeSelect.value : "",
      price: product.price,
      qty: 1
    });
    toggleCart();
  };
}

function addToCart(item) {
  if (!item || item.productId == null) return;
  const existing = cart.find(entry => entry.productId === item.productId && entry.color === item.color && entry.size === item.size);
  if (existing) existing.qty = (existing.qty || 1) + 1;
  else cart.push(item);
  renderCart();
}

function toggleCart() {
  const panel = document.getElementById("cartPanel");
  if (panel) panel.classList.toggle("open");
}

function renderCart() {
  try { localStorage.setItem("maryamCart", JSON.stringify(cart)); } catch {}
  const count = cart.reduce((total, item) => total + (item.qty || 1), 0);
  const countNode = document.getElementById("cartCount");
  if (countNode) countNode.textContent = new Intl.NumberFormat("fa-IR").format(count);

  const itemsNode = document.getElementById("cartItems");
  if (itemsNode) {
    itemsNode.innerHTML = cart.length ? cart.map((item, index) => {
      const options = [item.color, item.size ? "سایز " + item.size : ""].filter(Boolean).join("، ");
      return '<div class="cartline"><div class="cart-product"><b>' + esc(item.name) + '</b><small class="muted">' + esc(options || "گزینه انتخابی ثبت نشده") + '</small><small class="muted">' + toman(item.price) + '</small></div><div class="cart-item-actions"><div class="qty-controls"><button type="button" data-cart-action="minus" data-index="' + index + '" aria-label="کم کردن تعداد">−</button><span>' + new Intl.NumberFormat("fa-IR").format(item.qty || 1) + '</span><button type="button" data-cart-action="plus" data-index="' + index + '" aria-label="زیاد کردن تعداد">+</button></div><button class="remove-item" type="button" data-cart-action="remove" data-index="' + index + '">حذف</button></div></div>';
    }).join("") : '<p class="muted">سبد خرید شما خالی است.</p>';

    itemsNode.querySelectorAll("[data-cart-action]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.index);
        const item = cart[index];
        if (!item) return;
        if (button.dataset.cartAction === "plus") item.qty = (item.qty || 1) + 1;
        if (button.dataset.cartAction === "minus") {
          item.qty = (item.qty || 1) - 1;
          if (item.qty <= 0) cart.splice(index, 1);
        }
        if (button.dataset.cartAction === "remove") cart.splice(index, 1);
        renderCart();
      });
    });
  }

  const totalNode = document.getElementById("cartTotal");
  if (totalNode) {
    const allPriced = cart.length && cart.every(item => Number.isFinite(item.price));
    const total = cart.reduce((sum, item) => sum + (Number.isFinite(item.price) ? item.price * (item.qty || 1) : 0), 0);
    totalNode.textContent = !cart.length ? "" : allPriced ? "جمع کل: " + toman(total) : "مبلغ نهایی پس از استعلام قیمت مشخص می‌شود.";
  }

  const checkout = document.getElementById("checkoutWhatsApp");
  if (checkout) {
    const disabled = !cart.length;
    checkout.classList.toggle("is-disabled", disabled);
    checkout.setAttribute("aria-disabled", String(disabled));
    if (disabled) checkout.href = "#";
    else {
      const lines = cart.map((item, index) => {
        const opts = [item.color, item.size ? "سایز " + item.size : ""].filter(Boolean).join("، ");
        return (index + 1) + ". " + item.name + (opts ? " (" + opts + ")" : "") + " — تعداد: " + (item.qty || 1) + " — " + toman(item.price);
      });
      const message = "سلام، برای ثبت سفارش از فروشگاه کیف و کفش مریم راهنمایی می‌خواستم:\n" + lines.join("\n") + "\nلطفاً قیمت و موجودی نهایی را تأیید بفرمایید.";
      checkout.href = "https://wa.me/" + phoneForWhatsApp + "?text=" + encodeURIComponent(message);
    }
  }
}

const detailPage = document.getElementById("detailPage");
if (detailPage) {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const product = products.find(item => item.id === id);
  if (product) showProduct(product);
  else {
    const article = detailPage.querySelector("article");
    if (article) article.textContent = "محصول پیدا نشد.";
  }
} else {
  render();
}
renderCart();
updateFavoriteCount();

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const panel = document.getElementById("cartPanel");
    if (panel) panel.classList.remove("open");
  }
});
