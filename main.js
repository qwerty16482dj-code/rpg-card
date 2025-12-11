
import './style.css'
import { createClient } from '@supabase/supabase-js'

// 1. Подключаемся к базе
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
)

// 2. Находим элементы на странице
const els = {
  name: document.getElementById('char-name'),
  class: document.getElementById('char-class'),
  level: document.getElementById('char-level'),
  bio: document.getElementById('char-bio'),
  stats: document.getElementById('stats-list'),
  inv: document.getElementById('inventory-list'),
  themeBtn: document.getElementById('theme-toggle')
}

// 3. Функция загрузки
async function loadCharacter() {
  // Запрос к Supabase: "Дай мне первую запись из таблицы characters"
  const { data, error } = await supabase
    .from('characters')
    .select('*')
    .limit(1)
    .single()

  if (error) {
    console.error('Ошибка:', error)
    els.name.innerText = "Ошибка сети :("
    return
  }

  // Если всё ок — рисуем данные
  render(data)
}

function render(char) {
  els.name.innerText = char.name
  els.class.innerText = char.class
  els.level.innerText = char.level
  els.bio.innerText = char.bio

  // Рисуем Статы
  els.stats.innerHTML = ''
  for (const [key, val] of Object.entries(char.stats)) {
    els.stats.innerHTML += `<li><span>${key}</span> <b>${val}</b></li>`
  }

  // Оригинальный код:
// ...
// Рисуем Инвентарь
// НОВЫЙ код для Инвентаря
// ... внутри функции render(char)

// НОВЫЙ код для Инвентаря
els.inv.innerHTML = ''
char.inventory.forEach(item => {
    const div = document.createElement('div');
    div.className = 'inv-item';
    div.innerText = item;
    
    // ДОБАВЛЯЕМ JS-ЛОГИКУ:
    div.title = `Это ${item}. Он добавляет +1 к характеристике!`; 

    // Добавляем обработчик КЛИКА для явной проверки:
    div.addEventListener('click', () => {
        alert(`Вы использовали: ${item}! (Визуальный эффект пока не реализован)`);
    });

    els.inv.appendChild(div);
});
// ...
// ...
}

// 4. Логика смены темы
els.themeBtn.addEventListener('click', () => {
  const isLight = document.body.getAttribute('data-theme') === 'light'
  document.body.setAttribute('data-theme', isLight ? 'dark' : 'light')
})

// Запуск при старте
loadCharacter()