const root = document.documentElement;
const themeButton = document.querySelector(".theme-button");
const themeColor = document.querySelector('meta[name="theme-color"]');
const screenshots = document.querySelectorAll(".app-screen");
const themeKey = "fitora-site.theme";

function refreshScreenshot(screenshot) {
  const suffix = root.dataset.theme === "light" ? "_light" : "";
  const path = `assets/${screenshot.dataset.screen}${suffix}.png`;
  if (screenshot.getAttribute("src") !== path) screenshot.src = path;
}

function applyTheme(theme) {
  const isLight = theme === "light";
  const buttonLabel = isLight ? "فعال‌کردن تم تیره" : "فعال‌کردن تم روشن";
  root.dataset.theme = isLight ? "light" : "dark";
  themeButton.setAttribute("aria-label", buttonLabel);
  themeButton.title = buttonLabel;
  themeColor.content = isLight ? "#edf5f0" : "#050b09";
  screenshots.forEach(refreshScreenshot);
}

try {
  applyTheme(localStorage.getItem(themeKey));
} catch {
  applyTheme(root.dataset.theme);
}

themeButton.addEventListener("click", () => {
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(theme);
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    // The active theme still works when browser storage is unavailable.
  }
});

const features = {
  meal: {
    title: "غذای هر روز، مطابق هدف تو",
    description: "برای صبحانه، ناهار، شام و میان‌وعده پیشنهادهای ایرانی متناسب با هدف کالری، سلیقه و بودجه‌ات بگیر.",
    details: ["ثبت چند غذا در یک وعده", "نمایش کالری، پروتئین، کربوهیدرات و چربی روزانه"],
    screen: "4_meal_plan",
    alt: "صفحهٔ برنامهٔ غذایی فیتورا",
  },
  training: {
    title: "تمرین به سبک زندگی تو",
    description: "تعداد روزهایی که وقت داری، محل تمرین و سابقه‌ات رو مشخص کن تا برنامهٔ هفتگی‌ات آماده بشه.",
    details: ["تمرین در خانه بدون وسیله یا در باشگاه", "راهنمای اجرا و نکتهٔ فنی برای هر حرکت"],
    screen: "6_workout_plan",
    alt: "صفحهٔ برنامهٔ هفتگی تمرین فیتورا",
  },
  logging: {
    title: "وعده‌هات رو یک‌جا ثبت کن",
    description: "غذاها بر اساس وعده مرتب شدن تا زودتر پیداشون کنی. چند غذا رو انتخاب کن و همه رو با هم ثبت کن.",
    details: ["انتخاب چند غذا برای یک وعده", "مرور مجموع کالری و مواد مغذی روز"],
    screen: "5_add_food",
    alt: "صفحهٔ انتخاب چند غذا برای ثبت یک وعده در فیتورا",
  },
};

const tabList = document.querySelector(".feature-tabs");
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
const panel = document.querySelector("#feature-panel");
const panelTitle = panel.querySelector("h3");
const panelDescription = panel.querySelector("p");
const panelDetails = panel.querySelector("ul");
const featureScreen = document.querySelector("#feature-screen");

function activateFeature(tab) {
  const feature = features[tab.dataset.feature];
  for (const option of tabs) {
    const isSelected = option === tab;
    option.setAttribute("aria-selected", String(isSelected));
    option.tabIndex = isSelected ? 0 : -1;
  }
  panel.setAttribute("aria-labelledby", tab.id);
  panelTitle.textContent = feature.title;
  panelDescription.textContent = feature.description;
  panelDetails.replaceChildren(...feature.details.map((detail) => {
    const item = document.createElement("li");
    item.textContent = detail;
    return item;
  }));
  featureScreen.dataset.screen = feature.screen;
  featureScreen.alt = feature.alt;
  refreshScreenshot(featureScreen);
}

for (const tab of tabs) {
  tab.addEventListener("click", () => activateFeature(tab));
}

tabList.addEventListener("keydown", (event) => {
  const currentIndex = tabs.indexOf(event.target);
  if (currentIndex === -1) return;

  let nextIndex;
  switch (event.key) {
    case "ArrowLeft":
      nextIndex = (currentIndex + 1) % tabs.length;
      break;
    case "ArrowRight":
      nextIndex = (currentIndex + tabs.length - 1) % tabs.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = tabs.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  activateFeature(tabs[nextIndex]);
  tabs[nextIndex].focus();
});
