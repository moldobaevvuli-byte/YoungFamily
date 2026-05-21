// =========================================================
// 1. МОБИЛЬНОЕ МЕНЮ (БУРГЕР) - РАБОТАЕТ НА ВСЕХ СТРАНИЦАХ
// =========================================================
const burgerBtn = document.getElementById("burger-btn");
const nav = document.querySelector(".nav");

if (burgerBtn) {
  burgerBtn.addEventListener("click", () => {
    burgerBtn.classList.toggle("active");
    nav.classList.toggle("active");
  });
}

// =========================================================
// 2. ЛОГИКА ФИЛЬТРАЦИИ И ПОИСКА - ТОЛЬКО ДЛЯ СТРАНИЦЫ СОВЕТОВ
// =========================================================
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const tabBtns = document.querySelectorAll(".tab-btn");
const contentItems = document.querySelectorAll(".content-item");
const noResultsMsg = document.getElementById("noResultsMsg");

// Проверяем, есть ли на странице поиск (чтобы скрипт не ругался на главной)
if (searchInput) {
  let currentCategory = "all"; // По умолчанию выбраны все темы
  let currentSearchTerm = ""; // Строка поиска изначально пустая
  let currentTab = "article"; // По умолчанию открыта вкладка "Статьи"

  // Главная функция, которая решает, что показывать, а что прятать
  function filterContent() {
    let visibleCount = 0;

    contentItems.forEach((item) => {
      const itemCategory = item.getAttribute("data-category");
      const itemType = item.getAttribute("data-type");
      const itemText = item.innerText.toLowerCase();

      // Проверяем все 3 условия совпадения
      const matchesTab = itemType === currentTab;
      const matchesCategory =
        currentCategory === "all" || itemCategory === currentCategory;
      const matchesSearch = itemText.includes(currentSearchTerm);

      // Если карточка подходит, делаем её видимой
      if (matchesTab && matchesCategory && matchesSearch) {
        item.style.display = "flex";
        visibleCount++;
      } else {
        item.style.display = "none"; // Иначе прячем
      }
    });

    // Если подходящих карточек 0, показываем грустный смайлик
    if (visibleCount === 0) {
      noResultsMsg.style.display = "block";
    } else {
      noResultsMsg.style.display = "none";
    }
  }

  // Запускаем фильтр один раз при загрузке страницы, чтобы всё расставилось по местам
  filterContent();

  // 1. Отслеживаем ввод текста в поиск
  searchInput.addEventListener("input", (e) => {
    currentSearchTerm = e.target.value.toLowerCase();
    filterContent();
  });

  // 2. Отслеживаем клики по кнопкам категорий (Психология, Сон и т.д.)
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Переключаем активную кнопку
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      currentCategory = btn.getAttribute("data-filter");
      filterContent();
    });
  });

  // 3. Отслеживаем клики по верхним вкладкам (Статьи / Советы)
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Переключаем активную вкладку
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      currentTab = btn.getAttribute("data-type");
      filterContent();
    });
  });
}
