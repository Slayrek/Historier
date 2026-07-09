import os
import sys
import json
import uuid
import shutil
import threading
import webview
import google.generativeai as genai
from dotenv import load_dotenv

if getattr(sys, 'frozen', False):
    ASSETS_DIR = sys._MEIPASS
    USER_DIR = os.path.dirname(sys.executable)
else:
    ASSETS_DIR = os.path.dirname(os.path.realpath(__file__))
    USER_DIR = ASSETS_DIR

ENV_PATH = os.path.join(USER_DIR, '.env')
CONFIG_PATH = os.path.join(USER_DIR, 'config.json')

load_dotenv(ENV_PATH)

BOOKS_DIR = os.path.join(USER_DIR, 'books')
if not os.path.exists(BOOKS_DIR):
    os.makedirs(BOOKS_DIR)

class Api:
    def __init__(self):
        self.chat_sessions = {}
        self.window = None
        self._load_global_config()
        self._init_gemini()

    def _init_gemini(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        if not self.api_key or self.api_key == "your_api_key_here":
            print("WARNING: GEMINI_API_KEY is not set properly in .env")
        else:
            genai.configure(api_key=self.api_key)

    def _load_global_config(self):
        self.global_config = {
            "temperature": 1.0,
            "font_size": "normal"
        }
        if os.path.exists(CONFIG_PATH):
            try:
                with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
                    self.global_config.update(json.load(f))
            except:
                pass

    def get_settings(self):
        return {
            "api_key": self.api_key if self.api_key else "",
            "temperature": self.global_config.get("temperature", 1.0),
            "font_size": self.global_config.get("font_size", "normal"),
            "language": self.global_config.get("language", "en")
        }

    def save_setting(self, key, value):
        if key == "api_key":
            self._set_env("GEMINI_API_KEY", str(value))
            os.environ["GEMINI_API_KEY"] = str(value)
            self._init_gemini()
        else:
            self.global_config[key] = value
            with open(CONFIG_PATH, 'w', encoding='utf-8') as f:
                json.dump(self.global_config, f, indent=4)
        return True

    def _set_env(self, key, value):
        if not os.path.exists(ENV_PATH):
            with open(ENV_PATH, 'w', encoding='utf-8') as f:
                f.write(f"{key}={value}\n")
            return
        with open(ENV_PATH, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        found = False
        for i, line in enumerate(lines):
            if line.startswith(f"{key}="):
                lines[i] = f"{key}={value}\n"
                found = True
                break
        if not found:
            if lines and not lines[-1].endswith('\n'):
                lines.append('\n')
            lines.append(f"{key}={value}\n")
        with open(ENV_PATH, 'w', encoding='utf-8') as f:
            f.writelines(lines)

    def set_window(self, window):
        self.window = window

    def close_window(self):
        if self.window: threading.Timer(0.05, self.window.destroy).start()
    def minimize_window(self):
        if self.window: threading.Timer(0.05, self.window.minimize).start()
    def toggle_maximize_window(self):
        if self.window: threading.Timer(0.05, self.window.toggle_fullscreen).start()

    def get_books(self):
        books = []
        for folder in os.listdir(BOOKS_DIR):
            folder_path = os.path.join(BOOKS_DIR, folder)
            if os.path.isdir(folder_path):
                cfg_path = os.path.join(folder_path, 'bookcfg.json')
                if os.path.exists(cfg_path):
                    try:
                        with open(cfg_path, 'r', encoding='utf-8') as f:
                            cfg = json.load(f)
                            books.append({
                                'id': cfg.get('id', folder),
                                'title': cfg.get('title', 'Unknown Book'),
                                'folder': folder
                            })
                    except Exception as e:
                        print(f"Error loading book {folder}: {e}")
        books.reverse()
        return books

    def load_book(self, book_id):
        book_folder = self._get_folder_by_id(book_id)
        if not book_folder: return {"error": "Книгу не знайдено"}
        
        cfg_path = os.path.join(BOOKS_DIR, book_folder, 'bookcfg.json')
        hist_path = os.path.join(BOOKS_DIR, book_folder, 'history.json')
        
        with open(cfg_path, 'r', encoding='utf-8') as f:
            cfg = json.load(f)
            
        history = []
        if os.path.exists(hist_path):
            with open(hist_path, 'r', encoding='utf-8') as f:
                history = json.load(f)
                
        self._init_chat_session(book_id, cfg, history)
        return {"cfg": cfg, "history": history}

    def delete_book(self, book_id):
        folder = self._get_folder_by_id(book_id)
        if folder:
            shutil.rmtree(os.path.join(BOOKS_DIR, folder))
            if book_id in self.chat_sessions:
                del self.chat_sessions[book_id]
            return True
        return False
        
    def edit_book(self, book_id, new_config):
        folder = self._get_folder_by_id(book_id)
        if not folder: return {"error": "Book not found"}
        cfg_path = os.path.join(BOOKS_DIR, folder, 'bookcfg.json')
        with open(cfg_path, 'r', encoding='utf-8') as f:
            cfg = json.load(f)
            
        for k, v in new_config.items():
            if k not in ['id', 'folder', 'annotation']:
                cfg[k] = v
                
        with open(cfg_path, 'w', encoding='utf-8') as f:
            json.dump(cfg, f, ensure_ascii=False, indent=4)
            
        self.load_book(book_id) 
        return True

    def start_story(self, config):
        if not self.api_key or self.api_key == "your_api_key_here":
            return {"error": "API ключ не знайдено в Налаштуваннях."}
            
        book_id = str(uuid.uuid4())
        title = config.get('title', 'Нова Історія')
        safe_title = "".join([c for c in title if c.isalnum() or c==' ']).rstrip()
        if not safe_title: safe_title = "Book"
        folder_name = f"{safe_title.replace(' ', '_')}_{book_id[:8]}"
        
        folder_path = os.path.join(BOOKS_DIR, folder_name)
        os.makedirs(folder_path, exist_ok=True)
        
        config['id'] = book_id
        config['folder'] = folder_name
        config['annotation'] = "Історія тільки починається. Поки що немає важливих подій."
        
        with open(os.path.join(folder_path, 'bookcfg.json'), 'w', encoding='utf-8') as f:
            json.dump(config, f, ensure_ascii=False, indent=4)
            
        try:
            chat = self._init_chat_session(book_id, config, [])
            response = chat.send_message("Почни історію згідно з налаштуваннями і обов'язково надай 2 варіанти дій для головного героя.")
            
            try:
                data = json.loads(response.text)
            except:
                return {"error": "Не вдалося розпарсити відповідь ШІ."}
                
            resp_text = data.get("story_text", "Сталася помилка генерації тексту. ШІ не повернув story_text.")
            options = [data.get("option_1", "Продовжити"), data.get("option_2", "Йти далі")]
            
            history = [
                {"role": "system", "text": "Почни історію..."}, 
                {"role": "model", "text": resp_text, "options": options}
            ]
            
            with open(os.path.join(folder_path, 'history.json'), 'w', encoding='utf-8') as f:
                json.dump(history, f, ensure_ascii=False, indent=4)
                
            return {"book_id": book_id, "response": resp_text, "options": options, "annotation": config['annotation'], "title": title}
        except Exception as e:
            return {"error": str(e)}

    def continue_story(self, book_id, user_text, is_random=False):
        if not self.api_key or self.api_key == "your_api_key_here":
            return {"error": "API ключ не знайдено"}
            
        book_folder = self._get_folder_by_id(book_id)
        if not book_folder: return {"error": "Книгу не знайдено"}
        
        if book_id not in self.chat_sessions:
            self.load_book(book_id)
            
        chat = self.chat_sessions.get(book_id)
        if not chat: return {"error": "Не вдалося ініціалізувати чат"}
        
        try:
            if is_random:
                prompt = "Зроби вибір за мене, придумай несподіваний хід подій і продовжуй історію, обов'язково дай 2 нові варіанти."
                user_record = "Довільний вибір."
            else:
                prompt = f"Користувач обрав дію: '{user_text}'. Продовжуй історію та обов'язково дай 2 нові варіанти."
                user_record = user_text

            response = chat.send_message(prompt)
            
            try:
                data = json.loads(response.text)
            except:
                return {"error": "Не вдалося розпарсити відповідь ШІ."}
                
            resp_text = data.get("story_text", "Сталася помилка генерації тексту. ШІ не повернув story_text.")
            options = [data.get("option_1", "Продовжити"), data.get("option_2", "Йти далі")]
            
            hist_path = os.path.join(BOOKS_DIR, book_folder, 'history.json')
            history = []
            if os.path.exists(hist_path):
                with open(hist_path, 'r', encoding='utf-8') as f:
                    history = json.load(f)
            
            history.append({"role": "user", "text": user_record})
            history.append({"role": "model", "text": resp_text, "options": options})
            
            with open(hist_path, 'w', encoding='utf-8') as f:
                json.dump(history, f, ensure_ascii=False, indent=4)
                
            threading.Thread(target=self._update_annotation, args=(book_id, user_record, resp_text)).start()
            
            return {"response": resp_text, "options": options}
        except Exception as e:
            print(f"Error continuing story: {e}")
            return {"error": f"Помилка зв'язку з ШІ: {str(e)}"}

    def _update_annotation(self, book_id, user_text, resp_text):
        try:
            book_folder = self._get_folder_by_id(book_id)
            if not book_folder: return
            cfg_path = os.path.join(BOOKS_DIR, book_folder, 'bookcfg.json')
            with open(cfg_path, 'r', encoding='utf-8') as f:
                cfg = json.load(f)
                
            summary_model = genai.GenerativeModel(model_name="gemini-2.5-flash")
            lang = self.global_config.get("language", "en")
            if lang == "en":
                prompt = f"""
You work in the background. YOUR RULE: NO EMOJIS EVER.
Current memory: "{cfg.get('annotation', '')}"
New event: {user_text}
New development: {resp_text}

Task: Update the memory (up to 4-6 sentences). Preserve previous important facts. No emojis. Return ONLY the text.
"""
            else:
                prompt = f"""
Ти працюєш у фоні системи. ТВОЄ ПРАВИЛО: ЖОДНИХ ЕМОДЗІ. 
Поточна анотація: "{cfg.get('annotation', '')}"
Нова подія: {user_text}
Новий розвиток: {resp_text}

Завдання: Онови анотацію (до 4-6 речень). Збережи попередні важливі факти. Без емодзі. Поверни ЛИШЕ текст.
"""
            res = summary_model.generate_content(prompt)
            new_annotation = res.text.strip()
            
            cfg['annotation'] = new_annotation
            with open(cfg_path, 'w', encoding='utf-8') as f:
                json.dump(cfg, f, ensure_ascii=False, indent=4)
                
            if self.window:
                safe_annot = new_annotation.replace("'", "\\'").replace("\\", "\\\\").replace('\n', '\\n')
                self.window.evaluate_js(f"window.updateAnnotation('{safe_annot}')")
        except Exception as e:
            print("Error updating annotation:", e)

    def _get_folder_by_id(self, book_id):
        if not os.path.exists(BOOKS_DIR): return None
        for folder in os.listdir(BOOKS_DIR):
            cfg_path = os.path.join(BOOKS_DIR, folder, 'bookcfg.json')
            if os.path.exists(cfg_path):
                try:
                    with open(cfg_path, 'r', encoding='utf-8') as f:
                        if json.load(f).get('id') == book_id:
                            return folder
                except:
                    pass
        return None

    def _init_chat_session(self, book_id, cfg, history):
        gemini_history = []
        for h in history:
            role = "user" if h["role"] in ["user", "system"] else "model"
            if role == "model":
                gemini_history.append({"role": role, "parts": [json.dumps({"story_text": h.get("text", ""), "option_1": h.get("options", ["",""])[0], "option_2": h.get("options", ["",""])[1]}, ensure_ascii=False)]})
            else:
                gemini_history.append({"role": role, "parts": [h["text"]]})
            
        chars_text = "\n".join([f"- {c['name']} ({c['role']}): {c['desc']}" for c in cfg.get('characters', [])])
        
        lang = self.global_config.get("language", "en")
        
        if lang == "en":
            sys_prompt = f"""
You are a talented writer writing an interactive book. Respond exclusively in English.
RULE #1: ABSOLUTELY NO EMOJIS (EVER).

STRUCTURING (MARKDOWN):
You must use Markdown for literary formatting!
When the story reaches a new logical stage or a major event, start a new chapter using an H1 header (`# Chapter 1: Title`).
For smaller scenes use H2 (`## Subchapter`).
Use blockquotes (`>`) for important memories, letters, or inner thoughts.
Use italics (`*`) and bold (`**`) for emotional emphasis.

BOOK SETTINGS:
- Genre: {cfg.get('genre', '')}
- Tone/Atmosphere: {cfg.get('tone', '')}
- Pacing: {cfg.get('pacing', '')}
- Narrative Style: {cfg.get('style', '')}
- World Rules: {cfg.get('rules', '')}
- Synopsis: {cfg.get('synopsis', '')}
- Setting: {cfg.get('setting', '')}

CHARACTERS:
{chars_text}

INITIAL SCENARIO: {cfg.get('scenario', '')}

AI Memory:
{cfg.get('annotation', 'Empty for now')}

FORMAT REQUIREMENT:
You must always respond with a VALID JSON object with keys "story_text", "option_1", and "option_2".
"story_text" is the continuation of the story. Always format this text using Markdown.
"option_1" and "option_2" are two short options for the user's next action.
"""
        else:
            sys_prompt = f"""
Ти - талановитий письменник. Пишеш інтерактивну книгу. Відповідай виключно українською мовою. 
ПРАВИЛО №1: АБСОЛЮТНО ЖОДНИХ ЕМОДЗІ (НІКОЛИ). 

СТРУКТУРУВАННЯ (MARKDOWN):
Обов'язково використовуй Markdown для літературного форматування! 
Коли історія доходить до нового логічного етапу або значної зміни подій, починай нову главу, використовуючи заголовок H1 (`# Глава 1: Назва`). 
Для менших сцен використовуй H2 (`## Підглава`).
Використовуй цитати (`>`) для важливих спогадів, листів або внутрішніх роздумів.
Використовуй курсив (`*`) та жирний шрифт (`**`) для емоційних акцентів.

НАЛАШТУВАННЯ КНИГИ:
- Жанр: {cfg.get('genre', '')}
- Тон/Атмосфера: {cfg.get('tone', '')}
- Темп (Pacing): {cfg.get('pacing', '')}
- Стиль оповіді: {cfg.get('style', '')}
- Правила світу: {cfg.get('rules', '')}
- Введення/Синопсис: {cfg.get('synopsis', '')}
- Сетинг: {cfg.get('setting', '')}

ПЕРСОНАЖІ:
{chars_text}

ПОЧАТКОВИЙ СЦЕНАРІЙ: {cfg.get('scenario', '')}

Анотація:
{cfg.get('annotation', 'Поки пусто')}

ВИМОГА ДО ФОРМАТУ: 
Ти повинен завжди відповідати ВАЛІДНИМ JSON об'єктом з ключами "story_text", "option_1", та "option_2".
"story_text" - це продовження історії. Обов'язково форматуй цей текст за допомогою Markdown.
"option_1" та "option_2" - це два короткі варіанти наступної дії для користувача.
"""
        temperature = float(self.global_config.get("temperature", 1.0))
        
        model = genai.GenerativeModel(
            model_name="gemini-2.5-flash",
            system_instruction=sys_prompt,
            generation_config=genai.GenerationConfig(
                response_mime_type="application/json",
                temperature=temperature
            )
        )
        chat = model.start_chat(history=gemini_history)
        self.chat_sessions[book_id] = chat
        return chat

if __name__ == '__main__':
    api = Api()
    dir_path = os.path.dirname(os.path.realpath(__file__))
    html_file = os.path.join(dir_path, 'gui', 'index.html')
    
    window = webview.create_window(
        "HAIstorier",
        url=os.path.join(ASSETS_DIR, "gui", "index.html"),
        js_api=api,
        width=1200,
        height=800,
        min_size=(900, 600),
        frameless=True,
        transparent=True,
        easy_drag=False
    )
    window.events.loaded += lambda: api.set_window(window)
    webview.start(debug=False)
