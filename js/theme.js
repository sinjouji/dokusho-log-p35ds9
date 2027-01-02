// ========================================
// 2027/01/02
// テーマ管理
// テーマの追加・削除・分類は THEME_LIST で行う
// ========================================

// デフォルトテーマ
const DEFAULT_THEME = "yuusuzumi";

// テーマ一覧
// type はページ背景色を基準に light / dark で分類する
const THEME_LIST = [
  { id: "harunoniwa", name: "春の庭", type: "light" },
  { id: "yuusuzumi", name: "夕涼み", type: "light" },
  { id: "marin", name: "海の家", type: "light" },
  { id: "natsumatsuri", name: "夏祭り", type: "dark" },
  { id: "yuuyakekomichi", name: "夕焼け小径", type: "light" },
  { id: "asatsuyu", name: "朝露", type: "light" },
  { id: "ekisha", name: "駅舎", type: "dark" },
  { id: "tsukikage", name: "月影", type: "dark" },
  { id: "yoiyami", name: "宵闇", type: "dark" },
  { id: "bunmeikaika", name: "文明開化", type: "light" },
  { id: "taishomodern", name: "大正モダン", type: "light" },
  { id: "meijishosai", name: "明治書斎", type: "light" },
  { id: "bungakushoujo", name: "文学少女", type: "light" },
  { id: "nordicgreen", name: "北欧グリーン", type: "dark" },
];


// ========================================
// 現在のテーマを取得
// 保存済みテーマが一覧に存在しない場合はデフォルトを返す
// ========================================

function getSelectedTheme() {
  const saved = localStorage.getItem("selectedTheme");

  const exists = THEME_LIST.some(theme => theme.id === saved);

  return exists ? saved : DEFAULT_THEME;
}


// ========================================
// テーマを適用
// ========================================

function applyTheme(theme) {
  // 一覧に存在しないテーマはデフォルトに戻す
  const exists = THEME_LIST.some(item => item.id === theme);
  const selected = exists ? theme : DEFAULT_THEME;

  document.documentElement.setAttribute("data-theme", selected);
  localStorage.setItem("selectedTheme", selected);

  // テーマ選択欄が存在すれば表示も同期する
  const select = document.getElementById("theme-select");
  if (select) {
    select.value = selected;
  }

  if (typeof renderHome === "function") {
    renderHome();
  }

  if (typeof renderStats === "function") {
    renderStats();
  }
}


// ========================================
// 保存済みテーマを読み込む
// ========================================

function loadTheme() {
  applyTheme(getSelectedTheme());
}


// 起動時にテーマを読み込む
document.addEventListener("DOMContentLoaded", () => {
  loadTheme();
});
