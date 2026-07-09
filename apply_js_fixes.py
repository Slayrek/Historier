import json

# Read and update uk.json
with open("gui/locales/uk.json", "r", encoding="utf-8") as f:
    uk_data = json.load(f)

uk_data.update({
    "sidebar_memory_empty": "Поки пусто",
    "story_random_option": "Свій варіант",
    "story_creating": "Створення...",
    "modal_text_delete_dynamic": "Ви впевнені, що хочете видалити книгу \"{title}\"? Цю дію неможливо скасувати."
})

with open("gui/locales/uk.json", "w", encoding="utf-8") as f:
    json.dump(uk_data, f, ensure_ascii=False, indent=4)

# Read and update en.json
with open("gui/locales/en.json", "r", encoding="utf-8-sig") as f:
    en_data = json.load(f)

en_data.update({
    "sidebar_memory_empty": "Empty for now",
    "story_random_option": "Your variant",
    "story_creating": "Creating...",
    "modal_text_delete_dynamic": "Are you sure you want to delete the book \"{title}\"? This action cannot be undone."
})

with open("gui/locales/en.json", "w", encoding="utf-8") as f:
    json.dump(en_data, f, ensure_ascii=False, indent=4)

# Read and fix script.js
with open("gui/script.js", "r", encoding="utf-8") as f:
    content = f.read()

# Fix modal text
content = content.replace("document.getElementById('modal-title').textContent = 'Видалення';",
                          "document.getElementById('modal-title').textContent = currentLangData['modal_title_delete'] || 'Видалення';")
content = content.replace("document.getElementById('modal-desc').textContent = `Ви впевнені, що хочете видалити книгу \"${title}\"? Цю дію неможливо скасувати.`;",
                          "document.getElementById('modal-desc').textContent = (currentLangData['modal_text_delete_dynamic'] || `Ви впевнені, що хочете видалити книгу \"${title}\"? Цю дію неможливо скасувати.`).replace('{title}', title);")

# Fix loading text
content = content.replace("document.getElementById('current-book-title').textContent = \"Завантаження...\";",
                          "document.getElementById('current-book-title').textContent = currentLangData['sidebar_memory_loading'] || \"Завантаження...\";")
content = content.replace("document.getElementById('current-annotation').textContent = \"Завантаження...\";",
                          "document.getElementById('current-annotation').textContent = currentLangData['sidebar_memory_loading'] || \"Завантаження...\";")

content = content.replace("document.getElementById('current-annotation').textContent = data.cfg.annotation || \"Поки пусто\";",
                          "document.getElementById('current-annotation').textContent = data.cfg.annotation || currentLangData['sidebar_memory_empty'] || \"Поки пусто\";")

content = content.replace("document.getElementById('current-annotation').textContent = \"Створення...\";",
                          "document.getElementById('current-annotation').textContent = currentLangData['story_creating'] || \"Створення...\";")

content = content.replace("btnRandom.innerHTML = '<svg width=\"18\" height=\"18\" style=\"margin-right:8px\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"></path><polyline points=\"3.27 6.96 12 12.01 20.73 6.96\"></polyline><line x1=\"12\" y1=\"22.08\" x2=\"12\" y2=\"12\"></line></svg> Свій варіант';",
                          "btnRandom.innerHTML = '<svg width=\"18\" height=\"18\" style=\"margin-right:8px\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"></path><polyline points=\"3.27 6.96 12 12.01 20.73 6.96\"></polyline><line x1=\"12\" y1=\"22.08\" x2=\"12\" y2=\"12\"></line></svg> ' + (currentLangData['story_random_option'] || 'Свій варіант');")

content = content.replace("tocContainer.innerHTML = '<div class=\"toc-empty\">Глави ще не створені...</div>';",
                          "tocContainer.innerHTML = '<div class=\"toc-empty\">' + (currentLangData['sidebar_toc_empty'] || 'Глави ще не створені...') + '</div>';")

with open("gui/script.js", "w", encoding="utf-8") as f:
    f.write(content)
