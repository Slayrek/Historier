import os

html_path = r"e:\all\Historier\gui\index.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

replacements = {
    'title="Згорнути"': 'title="Згорнути" data-i18n-title="win_minimize"',
    'title="На весь екран"': 'title="На весь екран" data-i18n-title="win_maximize"',
    'title="Закрити"': 'title="Закрити" data-i18n-title="win_close"',
    '<h2>Мої Книги</h2>': '<h2 data-i18n="sidebar_my_books">Мої Книги</h2>',
    '<button id="new-book-btn" class="secondary-btn">+ Створити історію</button>': '<button id="new-book-btn" class="secondary-btn" data-i18n="sidebar_new_book">+ Створити історію</button>',
    'Налаштування\n                    </button>': '<span data-i18n="sidebar_settings">Налаштування</span>\n                    </button>',
    '<h1 id="settings-title-text">Налаштування <span class="accent">.</span></h1>': '<h1 id="settings-title-text"><span data-i18n="settings_title">Налаштування</span> <span class="accent">.</span></h1>',
    '<p class="subtitle">Глобальні параметри програми</p>': '<p class="subtitle" data-i18n="settings_subtitle">Глобальні параметри програми</p>',
    '<label>Gemini API Key</label>': '<label data-i18n="settings_api_key">Gemini API Key</label>',
    'placeholder="Введіть ваш ключ..."': 'placeholder="Введіть ваш ключ..." data-i18n-placeholder="settings_api_key_placeholder"',
    '<label>Креативність ШІ (Температура):': '<label><span data-i18n="settings_creativity">Креативність ШІ (Температура)</span>:',
    '<span>Сувора логіка</span>': '<span data-i18n="settings_creativity_logic">Сувора логіка</span>',
    '<span>Збалансовано</span>': '<span data-i18n="settings_creativity_balanced">Збалансовано</span>',
    '<span>Божевілля</span>': '<span data-i18n="settings_creativity_madness">Божевілля</span>',
    '<label>Розмір шрифту</label>': '<label data-i18n="settings_font_size">Розмір шрифту</label>',
    '<option value="small">Дрібний</option>': '<option value="small" data-i18n="settings_font_small">Дрібний</option>',
    '<option value="normal" selected>Нормальний</option>': '<option value="normal" selected data-i18n="settings_font_normal">Нормальний</option>',
    '<option value="large">Великий</option>': '<option value="large" data-i18n="settings_font_large">Великий</option>',
    '<h1 id="setup-title-text">Новий Всесвіт <span class="accent">.</span></h1>': '<h1 id="setup-title-text"><span data-i18n="setup_title">Новий Всесвіт</span> <span class="accent">.</span></h1>',
    '<p class="subtitle" id="setup-subtitle">Налаштуйте деталі вашої майбутньої книги</p>': '<p class="subtitle" id="setup-subtitle" data-i18n="setup_subtitle">Налаштуйте деталі вашої майбутньої книги</p>',
    '<label>Назва історії</label>': '<label data-i18n="setup_book_title">Назва історії</label>',
    'placeholder="Моя епічна історія"': 'placeholder="Моя епічна історія" data-i18n-placeholder="setup_book_title_placeholder"',
    '<label>Жанр</label>': '<label data-i18n="setup_genre">Жанр</label>',
    'placeholder="Наукова фантастика, Фентезі..."': 'placeholder="Наукова фантастика, Фентезі..." data-i18n-placeholder="setup_genre_placeholder"',
    '<label>Тон та Атмосфера</label>': '<label data-i18n="setup_tone">Тон та Атмосфера</label>',
    'placeholder="Похмурий, веселий, напружений..."': 'placeholder="Похмурий, веселий, напружений..." data-i18n-placeholder="setup_tone_placeholder"',
    '<label>Стиль оповіді</label>': '<label data-i18n="setup_style">Стиль оповіді</label>',
    '<option value="Від 1-ї особи">Від 1-ї особи</option>': '<option value="Від 1-ї особи" data-i18n="setup_style_1st">Від 1-ї особи</option>',
    '<option value="Від 3-ї особи">Від 3-ї особи</option>': '<option value="Від 3-ї особи" data-i18n="setup_style_3rd">Від 3-ї особи</option>',
    '<option value="Щоденник">Щоденник</option>': '<option value="Щоденник" data-i18n="setup_style_diary">Щоденник</option>',
    """<option value="Як п'єса">Як п'єса</option>""": """<option value="Як п'єса" data-i18n="setup_style_play">Як п'єса</option>""",
    '<label>Темп розповіді (Pacing)</label>': '<label data-i18n="setup_pacing">Темп розповіді (Pacing)</label>',
    'placeholder="Повільний розвиток, швидкий екшен..."': 'placeholder="Повільний розвиток, швидкий екшен..." data-i18n-placeholder="setup_pacing_placeholder"',
    '<label>Сетинг (Час та місце)</label>': '<label data-i18n="setup_setting">Сетинг (Час та місце)</label>',
    'placeholder="Неоновий Токіо, 2154 рік"': 'placeholder="Неоновий Токіо, 2154 рік" data-i18n-placeholder="setup_setting_placeholder"',
    '<label>Специфічні правила світу (World Rules)</label>': '<label data-i18n="setup_rules">Специфічні правила світу (World Rules)</label>',
    'placeholder="Наприклад: Магія заборонена, або гравітація працює навпаки..."': 'placeholder="Наприклад: Магія заборонена, або гравітація працює навпаки..." data-i18n-placeholder="setup_rules_placeholder"',
    '<label>Введення / Синопсис (для ШІ)</label>': '<label data-i18n="setup_synopsis">Введення / Синопсис (для ШІ)</label>',
    'placeholder="Короткий опис лору, про що історія, глобальний конфлікт, щоб ШІ одразу розумів контекст..."': 'placeholder="Короткий опис лору, про що історія, глобальний конфлікт, щоб ШІ одразу розумів контекст..." data-i18n-placeholder="setup_synopsis_placeholder"',
    '<label>Початковий Сценарій</label>': '<label data-i18n="setup_scenario">Початковий Сценарій</label>',
    """placeholder="Головний герой прокидається у пустелі і нічого не пам'ятає..." """: """placeholder="Головний герой прокидається у пустелі і нічого не пам'ятає..." data-i18n-placeholder="setup_scenario_placeholder" """,
    '<label>Персонажі</label>': '<label data-i18n="setup_chars_title">Персонажі</label>',
    '<button id="add-char-btn" class="small-btn">+ Додати персонажа</button>': '<button id="add-char-btn" class="small-btn" data-i18n="setup_add_char">+ Додати персонажа</button>',
    '<span id="start-btn-text">Розпочати написання</span>': '<span id="start-btn-text" data-i18n="setup_start_btn">Розпочати написання</span>',
    'title="Показати/Сховати Пам\'ять ШІ"': 'title="Показати/Сховати Пам\'ять ШІ" data-i18n-title="story_toggle_sidebar"',
    'placeholder="Що відбувається далі? (або оберіть варіант вище)..."': 'placeholder="Що відбувається далі? (або оберіть варіант вище)..." data-i18n-placeholder="story_input_placeholder"',
    'title="Відправити"': 'title="Відправити" data-i18n-title="story_send_btn"',
    'title="Прокрутити вниз"': 'title="Прокрутити вниз" data-i18n-title="story_scroll_bottom"',
    'Зміст\n                            </div>': '<span data-i18n="sidebar_toc">Зміст</span>\n                            </div>',
    '<div class="toc-empty">Глави ще не створені...</div>': '<div class="toc-empty" data-i18n="sidebar_toc_empty">Глави ще не створені...</div>',
    'ПАМ\'ЯТЬ ШІ (АНОТАЦІЯ)\n                            </div>': '<span data-i18n="sidebar_memory">ПАМ\'ЯТЬ ШІ (АНОТАЦІЯ)</span>\n                            </div>',
    '<div id="current-annotation" class="annotation-text">Завантаження...</div>': '<div id="current-annotation" class="annotation-text" data-i18n="sidebar_memory_loading">Завантаження...</div>',
    '<h3 id="modal-title">Підтвердження</h3>': '<h3 id="modal-title" data-i18n="modal_title_delete">Підтвердження</h3>',
    '<p id="modal-desc">Ви впевнені?</p>': '<p id="modal-desc" data-i18n="modal_text_delete">Ви впевнені?</p>',
    '<button id="modal-cancel" class="small-btn">Скасувати</button>': '<button id="modal-cancel" class="small-btn" data-i18n="modal_cancel">Скасувати</button>',
    '<button id="modal-confirm" class="small-btn danger">Так, видалити</button>': '<button id="modal-confirm" class="small-btn danger" data-i18n="modal_confirm">Так, видалити</button>'
}

for old_str, new_str in replacements.items():
    html = html.replace(old_str, new_str)

with open(html_path, "w", encoding="utf-8") as f:
    f.write(html)
