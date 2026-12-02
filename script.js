const languageButton = document.querySelector(".language-switch");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const currentLanguage = new URLSearchParams(window.location.search).get("lang") === "ar" ? "ar" : "en";

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

function updatePageLinks(language) {
  document.querySelectorAll("a[href]").forEach((link) => {
    const url = new URL(link.getAttribute("href"), window.location.href);
    if (url.origin !== window.location.origin || !url.pathname.endsWith(".html")) return;

    if (language === "ar") {
      url.searchParams.set("lang", "ar");
    } else {
      url.searchParams.delete("lang");
    }

    link.href = `${url.pathname.split("/").pop()}${url.search}${url.hash}`;
  });
}

function setLanguage(language) {
  const isArabic = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
    element.textContent = element.dataset[isArabic ? "ar" : "en"];
  });
  document.querySelectorAll("[data-aria-en][data-aria-ar]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[isArabic ? "ariaAr" : "ariaEn"]);
  });
  document.querySelectorAll("[data-alt-en][data-alt-ar]").forEach((element) => {
    element.alt = element.dataset[isArabic ? "altAr" : "altEn"];
  });
  document.querySelectorAll("[data-title-en][data-title-ar]").forEach((element) => {
    element.title = element.dataset[isArabic ? "titleAr" : "titleEn"];
  });

  if (languageButton) {
    languageButton.textContent = isArabic ? "English" : "العربية";
    languageButton.setAttribute("aria-label", isArabic ? "Switch to English" : "Switch to Arabic");
  }
  if (navigation) {
    navigation.setAttribute("aria-label", isArabic ? "القائمة الرئيسية" : "Main navigation");
  }

  const brand = document.querySelector(".nav-wrap .brand");
  if (brand) {
    brand.setAttribute("aria-label", isArabic ? "الصفحة الرئيسية لمركز ابن اليافعي الطبي" : "Ebn Al Yafei Medical Centre home");
  }
  if (menuButton) {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-label", isArabic
      ? (isExpanded ? "إغلاق القائمة" : "فتح القائمة")
      : (isExpanded ? "Close navigation" : "Open navigation"));
  }

  updatePageLinks(language);
}

if (languageButton) {
  languageButton.addEventListener("click", () => {
    setLanguage(document.documentElement.lang === "en" ? "ar" : "en");
  });
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", document.documentElement.lang === "ar"
      ? (!isExpanded ? "إغلاق القائمة" : "فتح القائمة")
      : (!isExpanded ? "Close navigation" : "Open navigation"));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

setLanguage(currentLanguage);
