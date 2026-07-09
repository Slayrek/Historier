import json

data = {
    "win_minimize": "Згорнути",
    "win_maximize": "На весь екран",
    "win_close": "Закрити",
    "sidebar_my_books": "Мої Книги",
    "sidebar_new_book": "+ Створити історію",
    "sidebar_settings": "Налаштування",
    "settings_title": "Налаштування",
    "settings_subtitle": "Глобальні параметри програми",
    "settings_api_key": "Gemini API Key",
    "settings_api_key_placeholder": "Введіть ваш ключ...",
    "settings_creativity": "Креативність ШІ (Температура)",
    "settings_creativity_logic": "Сувора логіка",
    "settings_creativity_balanced": "Збалансовано",
    "settings_creativity_madness": "Божевілля",
    "settings_font_size": "Розмір шрифту",
    "settings_font_small": "Дрібний",
    "settings_font_normal": "Нормальний",
    "settings_font_large": "Великий",
    "settings_language": "Мова (Language)",
    "setup_title": "Новий Всесвіт",
    "setup_subtitle": "Налаштуйте деталі вашої майбутньої книги",
    "setup_book_title": "Назва історії",
    "setup_book_title_placeholder": "Моя епічна історія",
    "setup_genre": "Жанр",
    "setup_genre_placeholder": "Наукова фантастика, Фентезі...",
    "setup_tone": "Тон та Атмосфера",
    "setup_tone_placeholder": "Похмурий, веселий, напружений...",
    "setup_style": "Стиль оповіді",
    "setup_style_1st": "Від 1-ї особи",
    "setup_style_3rd": "Від 3-ї особи",
    "setup_style_diary": "Щоденник",
    "setup_style_play": "Як п'єса",
    "setup_pacing": "Темп розповіді (Pacing)",
    "setup_pacing_placeholder": "Повільний розвиток, швидкий екшен...",
    "setup_setting": "Сетинг (Час та місце)",
    "setup_setting_placeholder": "Неоновий Токіо, 2154 рік",
    "setup_rules": "Специфічні правила світу (World Rules)",
    "setup_rules_placeholder": "Наприклад: Магія заборонена, або гравітація працює навпаки...",
    "setup_synopsis": "Введення / Синопсис (для ШІ)",
    "setup_synopsis_placeholder": "Короткий опис лору, про що історія, глобальний конфлікт, щоб ШІ одразу розумів контекст...",
    "setup_scenario": "Початковий Сценарій",
    "setup_scenario_placeholder": "Головний герой прокидається у пустелі і нічого не пам'ятає...",
    "setup_chars_title": "Персонажі",
    "setup_add_char": "+ Додати персонажа",
    "setup_start_btn": "Розпочати написання",
    "story_toggle_sidebar": "Показати/Сховати Пам'ять ШІ",
    "story_input_placeholder": "Що відбувається далі? (або оберіть варіант вище)...",
    "story_send_btn": "Відправити",
    "story_scroll_bottom": "Прокрутити вниз",
    "sidebar_toc": "Зміст",
    "sidebar_toc_empty": "Глави ще не створені...",
    "sidebar_memory": "ПАМ'ЯТЬ ШІ (АНОТАЦІЯ)",
    "sidebar_memory_loading": "Завантаження...",
    "modal_title_delete": "Видалення",
    "modal_text_delete": "Ви впевнені, що хочете видалити цю книгу?",
    "modal_cancel": "Скасувати",
    "modal_confirm": "Видалити",
    "char_name": "Ім'я",
    "char_role": "Роль",
    "char_desc": "Опис",
    "btn_edit": "Редагувати",
    "btn_delete": "Видалити",
    "loading_ai": "ШІ друкує...",
    "status_error": "Помилка: ",
    "setup_title_edit": "Редагування",
    "setup_subtitle_edit": "Змініть налаштування існуючої книги",
    "setup_start_btn_edit": "Зберегти зміни"
}

with open("gui/locales/uk.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=4)

import re
with open("gui/script.js", "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if re.search(r'\.innerHTML\s*=', line) or re.search(r'\.textContent\s*=', line) or re.search(r'\.innerText\s*=', line):
        print(f"{i+1}: {line.strip()}")
