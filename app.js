(function () {
  "use strict";

  const CONFIG = window.KISSA_CONFIG;
  const CATEGORIES = window.KISSA_CATEGORIES;
  const ALLERGENS = window.KISSA_ALLERGENS;
  const ITEMS = window.KISSA_ITEMS;

  const UI_TEXT = {
    ja: {
      kicker: "MOBILE MENU",
      featuredLabel: "本日のおすすめ",
      featuredCta: "詳しく見る →",
      filterAll: "すべて",
      filterHot: "☕ ホット可",
      filterIce: "🧊 アイス可",
      filterNoCaff: "🌿 ノンカフェイン",
      taxIncluded: "税込",
      quickAdd: "+ メモ",
      soldOut: "本日完売",
      itemCountSuffix: "品",
      emptyText: "条件に合うメニューが見つかりませんでした。",
      resetFilter: "絞り込みを解除",
      wifiTitle: "店内 Free Wi-Fi",
      paymentTitle: "お支払い方法",
      memoBarLabel: "注文メモを見る",
      memoBarSub: "店員さんへ見せてご注文できます",
      tempOptionLabel: "温度をお選びください",
      noteOptionLabel: "お好み（任意）",
      allergenHeading: "特定原材料等：",
      addToMemo: "注文メモに追加する",
      memoSheetTitle: "ご注文メモ",
      memoSheetHint: "こちらの画面をスタッフにお見せいただくか、口頭でお伝えください。",
      memoTotalLabel: "合計（税込）",
      clearMemo: "メモを空にする",
      doneMemo: "メニューに戻る",
      addedToast: "をメモに追加しました",
      hot: "HOT",
      ice: "ICE",
      memoEmpty: "まだメモに商品がありません。"
    },
    en: {
      kicker: "MOBILE MENU",
      featuredLabel: "Today's Pick",
      featuredCta: "View details →",
      filterAll: "All",
      filterHot: "☕ Hot",
      filterIce: "🧊 Iced",
      filterNoCaff: "🌿 Caffeine-Free",
      taxIncluded: "incl. tax",
      quickAdd: "+ Memo",
      soldOut: "Sold Out",
      itemCountSuffix: "items",
      emptyText: "No items match your current filter.",
      resetFilter: "Reset filters",
      wifiTitle: "Free Wi-Fi",
      paymentTitle: "Accepted Payments",
      memoBarLabel: "View Order Memo",
      memoBarSub: "Show this screen to our staff to order",
      tempOptionLabel: "Select temperature",
      noteOptionLabel: "Preferences (optional)",
      allergenHeading: "Allergens: ",
      addToMemo: "Add to Order Memo",
      memoSheetTitle: "Order Memo",
      memoSheetHint: "Please show this screen to our staff or place your order verbally.",
      memoTotalLabel: "Total (incl. tax)",
      clearMemo: "Clear Memo",
      doneMemo: "Back to Menu",
      addedToast: "added to memo",
      hot: "HOT",
      ice: "ICE",
      memoEmpty: "Your order memo is empty."
    }
  };

  // 自作レトロSVGイラスト（外部画像なしで高速・オフライン表示可能）
  const ICONS = {
    coffee: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="50" rx="20" ry="5" fill="#D8C5AE"/>
      <path d="M16 24H44V38C44 45 38 49 30 49C22 49 16 45 16 38V24Z" fill="#FFFDF9" stroke="#3D2A1F" stroke-width="2.5"/>
      <path d="M44 27H48C51 27 53 29 53 32C53 35 51 37 48 37H44" stroke="#3D2A1F" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="30" cy="24" rx="14" ry="4" fill="#4A2C1D" stroke="#3D2A1F" stroke-width="2"/>
      <path d="M23 16C22 13 24 11 23 8M30 15C29 12 31 10 30 7M37 16C36 13 38 11 37 8" stroke="#B06A28" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    "iced-coffee": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#C87E4B" stroke="#3D2A1F" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M21 26H43L41 52H23L21 26Z" fill="#3B2316"/>
      <rect x="24" y="29" width="7" height="7" rx="1.5" transform="rotate(-10 24 29)" fill="#F7EFE5" opacity="0.75"/>
      <rect x="33" y="33" width="7" height="7" rx="1.5" transform="rotate(12 33 33)" fill="#F7EFE5" opacity="0.7"/>
      <path d="M44 24H48C50.5 24 52 26 52 29V41C52 44 50.5 46 48 46H42" stroke="#9C562B" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M36 9L32 26" stroke="#B06A28" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    latte: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="51" rx="18" ry="4.5" fill="#D8C5AE"/>
      <path d="M18 22H46L43 44C42.5 47.5 38 50 32 50C26 50 21.5 47.5 21 44L18 22Z" fill="#EFE0CD" stroke="#3D2A1F" stroke-width="2.5"/>
      <path d="M19.5 30H44.5L43 43C42.5 46.5 38 49 32 49C26 49 21.5 46.5 21 43L19.5 30Z" fill="#8C583A"/>
      <ellipse cx="32" cy="22" rx="14" ry="4" fill="#FFFDF9" stroke="#3D2A1F" stroke-width="2"/>
      <path d="M28 22C29.5 20 34.5 20 36 22" stroke="#B06A28" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    vienna: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="52" rx="18" ry="4" fill="#D8C5AE"/>
      <path d="M17 26H43V39C43 46 37 50 30 50C23 50 17 46 17 39V26Z" fill="#4E2F1E" stroke="#3D2A1F" stroke-width="2.5"/>
      <path d="M43 29H47C50 29 52 31 52 34C52 37 50 39 47 39H43" stroke="#3D2A1F" stroke-width="2.5"/>
      <path d="M19 26C19 21 23 19 26 20C27 15 33 14 35 19C39 18 42 21 41 26Z" fill="#FFFDF9" stroke="#3D2A1F" stroke-width="2" stroke-linejoin="round"/>
      <path d="M27 15L30 11L33 15" stroke="#B06A28" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    tea: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 28C18 22 24 19 32 19C40 19 46 22 46 28V39C46 46 40 50 32 50C24 50 18 46 18 39V28Z" fill="#F9F1E4" stroke="#3D2A1F" stroke-width="2.5"/>
      <path d="M46 29H50C53 29 55 31.5 55 35C55 38.5 53 41 50 41H46" stroke="#3D2A1F" stroke-width="2.5"/>
      <path d="M18 33L11 26C10 25 11 23 13 24L19 27" stroke="#3D2A1F" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="32" cy="16" r="3" fill="#B06A28" stroke="#3D2A1F" stroke-width="2"/>
      <path d="M23 20H41" stroke="#B06A28" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    "cream-soda": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 22H43L40 48H24L21 22Z" fill="#32A87A" stroke="#265442" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M28 48H36V54H28V48Z" fill="#D8E5DF" stroke="#265442" stroke-width="2"/>
      <ellipse cx="32" cy="55" rx="11" ry="3" fill="#D8E5DF" stroke="#265442" stroke-width="2"/>
      <circle cx="32" cy="20" r="8" fill="#FFFDF5" stroke="#3D2A1F" stroke-width="2"/>
      <circle cx="35" cy="12" r="3.5" fill="#C93838" stroke="#3D2A1F" stroke-width="1.5"/>
      <path d="M36 9C38 6 41 6 43 7" stroke="#2E6B5E" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M25 11L29 36" stroke="#D95D39" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="28" cy="36" r="1.5" fill="#E9FFF5"/><circle cx="35" cy="41" r="1.5" fill="#E9FFF5"/>
    </svg>`,
    lemon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 20H44L41 53H23L20 20Z" fill="#FFF4B8" stroke="#3D2A1F" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="34" cy="35" r="8" fill="#F2C94C" stroke="#B07D12" stroke-width="1.8"/>
      <path d="M34 27V43M26 35H42" stroke="#FFF9DB" stroke-width="1.5"/>
      <circle cx="27" cy="44" r="1.5" fill="#FFFFFF"/><circle cx="37" cy="25" r="1.5" fill="#FFFFFF"/>
      <path d="M26 10L29 28" stroke="#2E6B5E" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    banana: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 20H43L39 48H25L21 20Z" fill="#FCE99F" stroke="#3D2A1F" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M29 48H35V54H29V48Z" fill="#EAE0D2" stroke="#3D2A1F" stroke-width="2"/>
      <ellipse cx="32" cy="55" rx="10" ry="2.8" fill="#EAE0D2" stroke="#3D2A1F" stroke-width="2"/>
      <path d="M37 18C41 13 47 14 48 18C45 20 42 22 39 22" fill="#F5CD47" stroke="#3D2A1F" stroke-width="2"/>
      <path d="M26 11L30 27" stroke="#B06A28" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    cocoa: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="51" rx="18" ry="4" fill="#D8C5AE"/>
      <path d="M17 25H43V39C43 46 37 50 30 50C23 50 17 46 17 39V25Z" fill="#F7EFE4" stroke="#3D2A1F" stroke-width="2.5"/>
      <path d="M43 28H47C50 28 52 30 52 33C52 36 50 38 47 38H43" stroke="#3D2A1F" stroke-width="2.5"/>
      <ellipse cx="30" cy="25" rx="13" ry="4" fill="#5E3624" stroke="#3D2A1F" stroke-width="2"/>
      <rect x="24" y="19" width="6" height="5" rx="1.5" fill="#FFFDF9" stroke="#3D2A1F" stroke-width="1.5"/>
      <rect x="31" y="20" width="6" height="5" rx="1.5" fill="#FFFDF9" stroke="#3D2A1F" stroke-width="1.5"/>
    </svg>`,
    pudding: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="49" rx="22" ry="6" fill="#EFE4D6" stroke="#3D2A1F" stroke-width="2.2"/>
      <path d="M21 26C21.5 23 24 22 32 22C40 22 42.5 23 43 26L46 44C46 46.5 40 48 32 48C24 48 18 46.5 18 44L21 26Z" fill="#F6C95E" stroke="#3D2A1F" stroke-width="2.2"/>
      <path d="M21 26C21.5 23 24 22 32 22C40 22 42.5 23 43 26L43.8 30C40 31.5 36 28.5 32 30.5C28 32.5 24 29 20.2 30.5L21 26Z" fill="#592C16"/>
      <path d="M27 21C27 18 30 16 32 17C34 16 37 18 37 21Z" fill="#FFFDF9" stroke="#3D2A1F" stroke-width="1.8"/>
      <circle cx="32" cy="14" r="3" fill="#C93838" stroke="#3D2A1F" stroke-width="1.5"/>
    </svg>`,
    hotcake: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="50" rx="23" ry="6" fill="#F4ECE0" stroke="#3D2A1F" stroke-width="2.2"/>
      <rect x="15" y="37" width="34" height="10" rx="5" fill="#D98B43" stroke="#3D2A1F" stroke-width="2.2"/>
      <rect x="17" y="27" width="30" height="10" rx="5" fill="#E39D54" stroke="#3D2A1F" stroke-width="2.2"/>
      <path d="M22 27C25 27 26 32 28 32C30 32 31 28 33 28C36 28 37 35 39 35C41 35 42 29 44 29" stroke="#9C4D15" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="27" y="21" width="10" height="6" rx="1.5" fill="#FBE274" stroke="#3D2A1F" stroke-width="1.8"/>
    </svg>`,
    parfait: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 23H44L38 45H26L20 23Z" fill="#4E2B1A" stroke="#3D2A1F" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M29 45H35V53H29V45Z" fill="#E7DFD3" stroke="#3D2A1F" stroke-width="2"/>
      <ellipse cx="32" cy="54" rx="11" ry="3" fill="#E7DFD3" stroke="#3D2A1F" stroke-width="2"/>
      <circle cx="28" cy="21" r="6" fill="#FFFDF5" stroke="#3D2A1F" stroke-width="2"/>
      <circle cx="36" cy="21" r="5.5" fill="#F5E5C8" stroke="#3D2A1F" stroke-width="2"/>
      <path d="M40 12L46 18L42 23" stroke="#C58B4B" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    cake: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="49" rx="22" ry="6" fill="#F4ECE0" stroke="#3D2A1F" stroke-width="2.2"/>
      <path d="M16 34L44 24L47 42L17 45L16 34Z" fill="#F6D58E" stroke="#3D2A1F" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 34L44 24L41 20L16 30Z" fill="#B56A2C" stroke="#3D2A1F" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,
    morning: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="44" rx="24" ry="11" fill="#FFFDF9" stroke="#3D2A1F" stroke-width="2.2"/>
      <path d="M16 28C16 25 20 23 26 23C32 23 36 25 36 28V41H16V28Z" fill="#F4D39E" stroke="#B06A28" stroke-width="2.2"/>
      <rect x="22" y="30" width="8" height="6" rx="1" fill="#F9E06B"/>
      <ellipse cx="44" cy="37" rx="5.5" ry="7" fill="#FFF5DF" stroke="#3D2A1F" stroke-width="2"/>
      <circle cx="40" cy="46" r="4" fill="#5D9C59"/>
    </svg>`,
    toast: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 24C16 18 22 15 32 15C42 15 48 18 48 24V46C48 48 46 50 44 50H20C18 50 16 48 16 46V24Z" fill="#F4D6A4" stroke="#9B5B23" stroke-width="2.6"/>
      <ellipse cx="32" cy="33" rx="10" ry="8" fill="#5B2428"/>
      <rect x="28" y="29" width="8" height="7" rx="1.5" fill="#FCE271" stroke="#9B5B23" stroke-width="1.5"/>
    </svg>`,
    pasta: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="11" y="35" width="42" height="14" rx="7" fill="#2E2A28" stroke="#1F1A17" stroke-width="2"/>
      <ellipse cx="32" cy="36" rx="18" ry="8" fill="#DF4E2A"/>
      <path d="M20 35C24 31 28 39 32 34C36 30 40 38 44 34" stroke="#F8A85B" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="26" cy="32" r="2.5" fill="#46894A"/>
      <circle cx="38" cy="33" r="2.5" fill="#B53123"/>
    </svg>`,
    sandwich: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="49" rx="22" ry="6" fill="#F4ECE0" stroke="#3D2A1F" stroke-width="2.2"/>
      <path d="M15 42L31 21L49 42H15Z" fill="#F9E5BD" stroke="#9B5B23" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M18 39L31 25L45 39" stroke="#F4C244" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  let state = {
    lang: "ja",
    category: "all",
    filter: "all",
    activeItem: null,
    selectedTemp: null,
    selectedNotes: new Set(),
    memo: loadMemo()
  };

  function loadMemo() {
    try {
      const raw = sessionStorage.getItem("kissa_order_memo_v1");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveMemo() {
    try {
      sessionStorage.setItem("kissa_order_memo_v1", JSON.stringify(state.memo));
    } catch (e) {
      // ignore storage failure in restricted modes
    }
  }

  const el = {
    shopKicker: document.getElementById("shopKicker"),
    shopName: document.getElementById("shopName"),
    shopTagline: document.getElementById("shopTagline"),
    shopHours: document.getElementById("shopHours"),
    morningBadge: document.getElementById("morningBadge"),
    langToggle: document.getElementById("langToggle"),
    featuredCard: document.getElementById("featuredCard"),
    featuredIllustration: document.getElementById("featuredIllustration"),
    featuredLabel: document.getElementById("featuredLabel"),
    featuredTitle: document.getElementById("featuredTitle"),
    featuredDesc: document.getElementById("featuredDesc"),
    featuredPrice: document.getElementById("featuredPrice"),
    featuredCta: document.getElementById("featuredCta"),
    categoryTabs: document.getElementById("categoryTabs"),
    filterAll: document.getElementById("filterAll"),
    filterHot: document.getElementById("filterHot"),
    filterIce: document.getElementById("filterIce"),
    filterNoCaff: document.getElementById("filterNoCaff"),
    filterRow: document.getElementById("filterRow"),
    menuSections: document.getElementById("menuSections"),
    emptyState: document.getElementById("emptyState"),
    emptyStateText: document.getElementById("emptyStateText"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    wifiCard: document.getElementById("wifiCard"),
    wifiTitle: document.getElementById("wifiTitle"),
    wifiSsid: document.getElementById("wifiSsid"),
    wifiPass: document.getElementById("wifiPass"),
    paymentTitle: document.getElementById("paymentTitle"),
    paymentList: document.getElementById("paymentList"),
    footerNotice: document.getElementById("footerNotice"),
    footerShopCopy: document.getElementById("footerShopCopy"),
    memoBarWrap: document.getElementById("memoBarWrap"),
    openMemoBtn: document.getElementById("openMemoBtn"),
    memoCountBadge: document.getElementById("memoCountBadge"),
    memoBarLabel: document.getElementById("memoBarLabel"),
    memoBarSub: document.getElementById("memoBarSub"),
    memoBarTotal: document.getElementById("memoBarTotal"),
    detailBackdrop: document.getElementById("detailBackdrop"),
    closeDetailBtn: document.getElementById("closeDetailBtn"),
    detailIllustration: document.getElementById("detailIllustration"),
    detailBadges: document.getElementById("detailBadges"),
    detailTitle: document.getElementById("detailTitle"),
    detailPrice: document.getElementById("detailPrice"),
    detailDesc: document.getElementById("detailDesc"),
    tempOptionGroup: document.getElementById("tempOptionGroup"),
    tempOptionLabel: document.getElementById("tempOptionLabel"),
    tempOptionPills: document.getElementById("tempOptionPills"),
    noteOptionGroup: document.getElementById("noteOptionGroup"),
    noteOptionLabel: document.getElementById("noteOptionLabel"),
    noteOptionPills: document.getElementById("noteOptionPills"),
    detailAllergens: document.getElementById("detailAllergens"),
    allergenHeading: document.getElementById("allergenHeading"),
    allergenValues: document.getElementById("allergenValues"),
    addToMemoBtn: document.getElementById("addToMemoBtn"),
    memoBackdrop: document.getElementById("memoBackdrop"),
    closeMemoBtn: document.getElementById("closeMemoBtn"),
    memoSheetTitle: document.getElementById("memoSheetTitle"),
    memoSheetHint: document.getElementById("memoSheetHint"),
    memoItemsList: document.getElementById("memoItemsList"),
    memoTotalLabel: document.getElementById("memoTotalLabel"),
    memoTotalPrice: document.getElementById("memoTotalPrice"),
    clearMemoBtn: document.getElementById("clearMemoBtn"),
    doneMemoBtn: document.getElementById("doneMemoBtn"),
    toast: document.getElementById("toast")
  };

  function formatYen(amount) {
    return "¥" + amount.toLocaleString("ja-JP");
  }

  function t(key) {
    return UI_TEXT[state.lang][key];
  }

  function getItemIconMarkup(iconName) {
    return ICONS[iconName] || ICONS.coffee;
  }

  function renderHeaderAndFooter() {
    const lang = state.lang;
    document.documentElement.lang = lang;
    el.shopKicker.textContent = t("kicker");
    el.shopName.textContent = CONFIG.shopName[lang];
    el.shopTagline.textContent = CONFIG.tagline[lang];
    el.shopHours.textContent = CONFIG.hours[lang];
    el.morningBadge.textContent = CONFIG.morningHours[lang];

    document.querySelectorAll("[data-lang-label]").forEach((node) => {
      node.classList.toggle("active", node.dataset.langLabel === lang);
    });

    el.filterAll.textContent = t("filterAll");
    el.filterHot.textContent = t("filterHot");
    el.filterIce.textContent = t("filterIce");
    el.filterNoCaff.textContent = t("filterNoCaff");
    el.emptyStateText.textContent = t("emptyText");
    el.resetFilterBtn.textContent = t("resetFilter");

    if (CONFIG.wifi && CONFIG.wifi.enabled) {
      el.wifiCard.classList.remove("hidden");
      el.wifiTitle.textContent = t("wifiTitle");
      el.wifiSsid.textContent = CONFIG.wifi.ssid;
      el.wifiPass.textContent = CONFIG.wifi.password;
    } else {
      el.wifiCard.classList.add("hidden");
    }

    el.paymentTitle.textContent = t("paymentTitle");
    el.paymentList.replaceChildren();
    CONFIG.payments[lang].forEach((method) => {
      const span = document.createElement("span");
      span.className = "payment-tag";
      span.textContent = method;
      el.paymentList.appendChild(span);
    });

    el.footerNotice.textContent = CONFIG.notice[lang];
    el.footerShopCopy.textContent = CONFIG.shopName[lang];

    el.memoBarLabel.textContent = t("memoBarLabel");
    el.memoBarSub.textContent = t("memoBarSub");
    el.memoSheetTitle.textContent = t("memoSheetTitle");
    el.memoSheetHint.textContent = t("memoSheetHint");
    el.memoTotalLabel.textContent = t("memoTotalLabel");
    el.clearMemoBtn.textContent = t("clearMemo");
    el.doneMemoBtn.textContent = t("doneMemo");
  }

  function renderFeatured() {
    const item = ITEMS.find((entry) => entry.id === CONFIG.featuredItemId) || ITEMS[0];
    if (!item) return;

    const lang = state.lang;
    el.featuredIllustration.innerHTML = getItemIconMarkup(item.icon);
    el.featuredLabel.textContent = t("featuredLabel");
    el.featuredTitle.textContent = item.name[lang];
    el.featuredDesc.textContent = item.description[lang];
    el.featuredPrice.textContent = `${formatYen(item.price)} (${t("taxIncluded")})`;
    el.featuredCta.textContent = t("featuredCta");
    el.featuredCard.onclick = () => openDetailSheet(item);
  }

  function renderCategoryTabs() {
    el.categoryTabs.replaceChildren();
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-tab" + (state.category === cat.id ? " active" : "");
      btn.role = "tab";
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.textContent = cat.label[state.lang];
      btn.addEventListener("click", () => {
        state.category = cat.id;
        renderCategoryTabs();
        renderMenu();
      });
      el.categoryTabs.appendChild(btn);
    });
  }

  function matchesFilter(item) {
    if (state.filter === "hot") return item.temps.includes("hot");
    if (state.filter === "ice") return item.temps.includes("ice");
    if (state.filter === "caffeineFree") return item.caffeineFree;
    return true;
  }

  function createMenuCard(item) {
    const lang = state.lang;
    const card = document.createElement("article");
    card.className = "menu-card" + (item.soldOut ? " is-sold-out" : "");

    const tapArea = document.createElement("button");
    tapArea.type = "button";
    tapArea.className = "card-main-tap";
    tapArea.addEventListener("click", () => openDetailSheet(item));

    const thumb = document.createElement("div");
    thumb.className = "card-thumb";
    thumb.setAttribute("aria-hidden", "true");
    thumb.innerHTML = getItemIconMarkup(item.icon);

    const info = document.createElement("div");
    info.className = "card-info";

    const topTags = document.createElement("div");
    topTags.className = "card-top-tags";

    if (item.soldOut) {
      const soldBadge = document.createElement("span");
      soldBadge.className = "item-badge sold-out";
      soldBadge.textContent = t("soldOut");
      topTags.appendChild(soldBadge);
    } else if (item.badge && item.badge[lang]) {
      const badge = document.createElement("span");
      badge.className = "item-badge";
      badge.textContent = item.badge[lang];
      topTags.appendChild(badge);
    }

    item.temps.forEach((temp) => {
      const pill = document.createElement("span");
      pill.className = `temp-pill ${temp}`;
      pill.textContent = t(temp);
      topTags.appendChild(pill);
    });

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name[lang];

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = item.description[lang];

    const bottom = document.createElement("div");
    bottom.className = "card-bottom";

    const price = document.createElement("span");
    price.className = "card-price";
    price.textContent = formatYen(item.price);

    const tax = document.createElement("span");
    tax.className = "price-tax";
    tax.textContent = t("taxIncluded");
    price.appendChild(tax);

    bottom.appendChild(price);

    if (topTags.childElementCount > 0) {
      info.appendChild(topTags);
    }
    info.appendChild(title);
    info.appendChild(desc);
    info.appendChild(bottom);

    tapArea.appendChild(thumb);
    tapArea.appendChild(info);
    card.appendChild(tapArea);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "quick-add-btn";
    addBtn.disabled = Boolean(item.soldOut);
    addBtn.textContent = item.soldOut ? t("soldOut") : t("quickAdd");
    addBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (item.soldOut) return;
      if (item.temps.length > 1 || (item.notes && item.notes.length > 0)) {
        openDetailSheet(item);
      } else {
        addMemoEntry(item, item.temps[0] || null, []);
      }
    });

    card.appendChild(addBtn);
    return card;
  }

  function renderMenu() {
    el.menuSections.replaceChildren();
    const visibleCategories = CATEGORIES.filter(
      (cat) => cat.id !== "all" && (state.category === "all" || state.category === cat.id)
    );

    let totalRendered = 0;

    visibleCategories.forEach((cat) => {
      const items = ITEMS.filter(
        (item) => item.category === cat.id && matchesFilter(item)
      );
      if (items.length === 0) return;

      totalRendered += items.length;

      const section = document.createElement("section");
      section.className = "menu-section";

      const header = document.createElement("div");
      header.className = "section-header";

      const h2 = document.createElement("h2");
      h2.className = "section-title";
      h2.textContent = cat.label[state.lang];

      const count = document.createElement("span");
      count.className = "section-count";
      count.textContent =
        state.lang === "ja"
          ? `${items.length}${t("itemCountSuffix")}`
          : `${items.length} ${t("itemCountSuffix")}`;

      header.appendChild(h2);
      header.appendChild(count);

      const grid = document.createElement("div");
      grid.className = "menu-grid";
      items.forEach((item) => grid.appendChild(createMenuCard(item)));

      section.appendChild(header);
      section.appendChild(grid);
      el.menuSections.appendChild(section);
    });

    el.emptyState.classList.toggle("hidden", totalRendered > 0);
  }

  function openDetailSheet(item) {
    state.activeItem = item;
    state.selectedTemp = item.temps.length > 0 ? item.temps[0] : null;
    state.selectedNotes = new Set();

    const lang = state.lang;
    el.detailIllustration.innerHTML = getItemIconMarkup(item.icon);

    el.detailBadges.replaceChildren();
    if (item.soldOut) {
      const b = document.createElement("span");
      b.className = "item-badge sold-out";
      b.textContent = t("soldOut");
      el.detailBadges.appendChild(b);
    } else if (item.badge && item.badge[lang]) {
      const b = document.createElement("span");
      b.className = "item-badge";
      b.textContent = item.badge[lang];
      el.detailBadges.appendChild(b);
    }

    el.detailTitle.textContent = item.name[lang];
    el.detailPrice.textContent = `${formatYen(item.price)} (${t("taxIncluded")})`;
    el.detailDesc.textContent = item.description[lang];

    // 温度選択
    if (item.temps.length > 0) {
      el.tempOptionGroup.classList.remove("hidden");
      el.tempOptionLabel.textContent = t("tempOptionLabel");
      el.tempOptionPills.replaceChildren();
      item.temps.forEach((temp) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "option-pill" + (state.selectedTemp === temp ? " selected" : "");
        pill.textContent = temp === "hot" ? "☕ HOT" : "🧊 ICE";
        pill.addEventListener("click", () => {
          state.selectedTemp = temp;
          el.tempOptionPills.querySelectorAll(".option-pill").forEach((p, idx) => {
            p.classList.toggle("selected", item.temps[idx] === temp);
          });
        });
        el.tempOptionPills.appendChild(pill);
      });
    } else {
      el.tempOptionGroup.classList.add("hidden");
    }

    // お好みメモ
    if (item.notes && item.notes.length > 0) {
      el.noteOptionGroup.classList.remove("hidden");
      el.noteOptionLabel.textContent = t("noteOptionLabel");
      el.noteOptionPills.replaceChildren();
      item.notes.forEach((noteObj, idx) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "option-pill";
        pill.textContent = noteObj[lang];
        pill.addEventListener("click", () => {
          if (state.selectedNotes.has(idx)) {
            state.selectedNotes.delete(idx);
            pill.classList.remove("selected");
          } else {
            state.selectedNotes.add(idx);
            pill.classList.add("selected");
          }
        });
        el.noteOptionPills.appendChild(pill);
      });
    } else {
      el.noteOptionGroup.classList.add("hidden");
    }

    // アレルゲン
    if (item.allergens && item.allergens.length > 0) {
      el.detailAllergens.classList.remove("hidden");
      el.allergenHeading.textContent = t("allergenHeading");
      el.allergenValues.textContent = item.allergens
        .map((key) => (ALLERGENS[key] ? ALLERGENS[key][lang] : key))
        .join(lang === "ja" ? "・" : ", ");
    } else {
      el.detailAllergens.classList.add("hidden");
    }

    el.addToMemoBtn.disabled = Boolean(item.soldOut);
    el.addToMemoBtn.textContent = item.soldOut ? t("soldOut") : t("addToMemo");

    el.detailBackdrop.classList.remove("hidden");
    el.detailBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeDetailSheet() {
    el.detailBackdrop.classList.add("hidden");
    el.detailBackdrop.setAttribute("aria-hidden", "true");
    state.activeItem = null;
  }

  function addMemoEntry(item, temp, noteIndices) {
    const sortedNotes = [...noteIndices].sort((a, b) => a - b);
    const key = `${item.id}::${temp || "none"}::${sortedNotes.join(",")}`;
    const existing = state.memo.find((entry) => entry.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      state.memo.push({
        key,
        itemId: item.id,
        temp: temp || null,
        noteIndices: sortedNotes,
        qty: 1
      });
    }

    saveMemo();
    renderMemoBar();
    showToast(`${item.name[state.lang]} ${t("addedToast")}`);
  }

  function renderMemoBar() {
    let totalCount = 0;
    let totalPrice = 0;

    state.memo.forEach((entry) => {
      const item = ITEMS.find((i) => i.id === entry.itemId);
      if (!item) return;
      totalCount += entry.qty;
      totalPrice += item.price * entry.qty;
    });

    el.memoCountBadge.textContent = String(totalCount);
    el.memoBarTotal.textContent = formatYen(totalPrice);
    el.memoBarWrap.classList.toggle("hidden", totalCount === 0);
  }

  function openMemoSheet() {
    renderMemoSheetBody();
    el.memoBackdrop.classList.remove("hidden");
    el.memoBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeMemoSheet() {
    el.memoBackdrop.classList.add("hidden");
    el.memoBackdrop.setAttribute("aria-hidden", "true");
  }

  function renderMemoSheetBody() {
    const lang = state.lang;
    el.memoItemsList.replaceChildren();

    let totalPrice = 0;

    if (state.memo.length === 0) {
      const p = document.createElement("p");
      p.className = "empty-state";
      p.textContent = t("memoEmpty");
      el.memoItemsList.appendChild(p);
      el.memoTotalPrice.textContent = formatYen(0);
      return;
    }

    state.memo.forEach((entry, idx) => {
      const item = ITEMS.find((i) => i.id === entry.itemId);
      if (!item) return;

      totalPrice += item.price * entry.qty;

      const row = document.createElement("div");
      row.className = "memo-row";

      const info = document.createElement("div");
      info.className = "memo-row-info";

      const title = document.createElement("p");
      title.className = "memo-row-title";
      title.textContent = item.name[lang];

      const parts = [];
      if (entry.temp) parts.push(t(entry.temp));
      if (entry.noteIndices && entry.noteIndices.length > 0 && item.notes) {
        entry.noteIndices.forEach((nIdx) => {
          if (item.notes[nIdx]) parts.push(item.notes[nIdx][lang]);
        });
      }
      parts.push(formatYen(item.price * entry.qty));

      const meta = document.createElement("p");
      meta.className = "memo-row-meta";
      meta.textContent = parts.join(" ／ ");

      info.appendChild(title);
      info.appendChild(meta);

      const controls = document.createElement("div");
      controls.className = "memo-row-controls";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn";
      minusBtn.setAttribute("aria-label", "数量を減らす");
      minusBtn.textContent = "−";
      minusBtn.addEventListener("click", () => {
        if (entry.qty > 1) {
          entry.qty -= 1;
        } else {
          state.memo.splice(idx, 1);
        }
        saveMemo();
        renderMemoBar();
        renderMemoSheetBody();
      });

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-val";
      qtyVal.textContent = String(entry.qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn";
      plusBtn.setAttribute("aria-label", "数量を増やす");
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", () => {
        entry.qty += 1;
        saveMemo();
        renderMemoBar();
        renderMemoSheetBody();
      });

      controls.appendChild(minusBtn);
      controls.appendChild(qtyVal);
      controls.appendChild(plusBtn);

      row.appendChild(info);
      row.appendChild(controls);
      el.memoItemsList.appendChild(row);
    });

    el.memoTotalPrice.textContent = formatYen(totalPrice);
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 2000);
  }

  function bindEvents() {
    el.langToggle.addEventListener("click", () => {
      state.lang = state.lang === "ja" ? "en" : "ja";
      renderAll();
    });

    el.filterRow.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        el.filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
          chip.classList.toggle("active", chip.dataset.filter === state.filter);
        });
        renderMenu();
      });
    });

    el.resetFilterBtn.addEventListener("click", () => {
      state.category = "all";
      state.filter = "all";
      el.filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.filter === "all");
      });
      renderCategoryTabs();
      renderMenu();
    });

    el.closeDetailBtn.addEventListener("click", closeDetailSheet);
    el.detailBackdrop.addEventListener("click", (ev) => {
      if (ev.target === el.detailBackdrop) closeDetailSheet();
    });

    el.addToMemoBtn.addEventListener("click", () => {
      if (!state.activeItem || state.activeItem.soldOut) return;
      addMemoEntry(state.activeItem, state.selectedTemp, state.selectedNotes);
      closeDetailSheet();
    });

    el.openMemoBtn.addEventListener("click", openMemoSheet);
    el.closeMemoBtn.addEventListener("click", closeMemoSheet);
    el.doneMemoBtn.addEventListener("click", closeMemoSheet);
    el.memoBackdrop.addEventListener("click", (ev) => {
      if (ev.target === el.memoBackdrop) closeMemoSheet();
    });

    el.clearMemoBtn.addEventListener("click", () => {
      state.memo = [];
      saveMemo();
      renderMemoBar();
      renderMemoSheetBody();
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        closeDetailSheet();
        closeMemoSheet();
      }
    });
  }

  function renderAll() {
    renderHeaderAndFooter();
    renderFeatured();
    renderCategoryTabs();
    renderMenu();
    renderMemoBar();
    if (!el.memoBackdrop.classList.contains("hidden")) {
      renderMemoSheetBody();
    }
  }

  bindEvents();
  renderAll();
})();
