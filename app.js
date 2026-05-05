// Исходные данные
const arr = ['10-02-2022', 'тест', '11/12/2023', '00/13/2022', '41/12/2023'];

/**
 * Проверяет валидность даты
 * @param {number} day - День
 * @param {number} month - Месяц (1-12)
 * @param {number} year - Год
 * @returns {boolean} true если дата корректна
 */
const isValidDate = (day, month, year) => {
  const date = new Date(year, month - 1, day);
  return (
    date.getDate() === day &&
    date.getMonth() === month - 1 &&
    date.getFullYear() === year
  );
};

/**
 * Основная функция решения задачи
 * Фильтрует невалидные даты и нормализует формат
 * @returns {string[]} Массив валидных дат в формате DD-MM-YYYY
 */
function solveTask() {
  return arr
    .filter((str) => {
      // Формат DD-MM-YYYY (дефис)
      const dash = str.match(/^(\d{2})-(\d{2})-(\d{4})$/);
      if (dash) {
        const [, d, m, y] = dash.map(Number);
        return isValidDate(d, m, y);
      }

      // Формат MM/DD/YYYY (слеш) — месяц на первом месте!
      const slash = str.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if (slash) {
        const [, month, day, year] = slash.map(Number);
        return isValidDate(day, month, year);
      }

      return false;
    })
    .map((str) => {
      // Конвертируем слеш-формат в дефисный с перестановкой
      if (str.includes('/')) {
        const [mm, dd, yyyy] = str.split('/');
        return `${dd}-${mm}-${yyyy}`;
      }
      return str;
    });
}

/**
 * Запускает решение и обновляет UI
 * Вызывается по клику на кнопку
 */
function runSolution() {
  const output = document.getElementById('output');
  const btn = document.getElementById('runBtn');

  // Визуальная обратная связь
  output.textContent = 'Выполнение...';
  output.className = 'output-box running';
  btn.disabled = true;
  btn.textContent = '⏳ Выполняется...';

  // Небольшая задержка для UX
  setTimeout(() => {
    try {
      const result = solveTask();

      // Вывод результата
      output.textContent = JSON.stringify(result);
      output.className = 'output-box';

      // Лог в консоль
      console.log('✅ Решение выполнено успешно:');
      console.log('Input:', arr);
      console.log('Output:', result);
      console.log('Количество валидных дат:', result.length);
    } catch (err) {
      output.textContent = '❌ Ошибка: ' + err.message;
      output.className = 'output-box error';
      console.error('❌ Ошибка выполнения:', err);
    } finally {
      // Возвращаем кнопку в исходное состояние
      btn.disabled = false;
      btn.textContent = '▶️ Запустить решение';
    }
  }, 300);
}

// Автоматический запуск при загрузке страницы (опционально)
// Раскомментируйте, если хотите видеть результат сразу:
// document.addEventListener('DOMContentLoaded', runSolution);

// Экспорт для тестирования (если понадобится в будущем)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { solveTask, isValidDate };
}
