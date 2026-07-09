with open('main.py', encoding='utf-8') as f:
    content = f.read()
content = content.replace('get("language", "uk")', 'get("language", "en")')
with open('main.py', 'w', encoding='utf-8') as f:
    f.write(content)

with open('gui/script.js', encoding='utf-8') as f:
    js_content = f.read()
js_content = js_content.replace("settings.language || 'uk'", "settings.language || 'en'")
js_content = js_content.replace('loadLanguage("uk")', 'loadLanguage("en")')
with open('gui/script.js', 'w', encoding='utf-8') as f:
    f.write(js_content)
