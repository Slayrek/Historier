document.addEventListener('DOMContentLoaded', () => {
    // Window controls
    document.getElementById('win-close').addEventListener('click', () => {
        if (window.pywebview) window.pywebview.api.close_window();
    });
    document.getElementById('win-minimize').addEventListener('click', () => {
        if (window.pywebview) window.pywebview.api.minimize_window();
    });
    document.getElementById('win-maximize').addEventListener('click', () => {
        if (window.pywebview) window.pywebview.api.toggle_maximize_window();
    });

    const setupScreen = document.getElementById('setup-screen');
    const storyScreen = document.getElementById('story-screen');
    const settingsScreen = document.getElementById('settings-screen');
    const bookList = document.getElementById('book-list');
    const storyContainer = document.getElementById('story-container');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const modal = document.getElementById('confirm-modal');
    const rightSidebar = document.getElementById('story-right-sidebar');
    const toggleSidebarBtn = document.getElementById('toggle-sidebar-btn');
    const scrollBottomBtn = document.getElementById('scroll-bottom-btn');
    
    let currentBookId = null;
    let editingBookId = null;
    let isGenerating = false;
    let currentLangData = {};

    if (toggleSidebarBtn) {
        toggleSidebarBtn.addEventListener('click', () => {
            rightSidebar.classList.toggle('hidden');
        });
    }

    if (scrollBottomBtn) {
        storyContainer.addEventListener('scroll', () => {
            // Show button if not at the bottom (with a threshold of 100px)
            if (storyContainer.scrollHeight - storyContainer.scrollTop - storyContainer.clientHeight > 100) {
                scrollBottomBtn.classList.remove('hidden');
            } else {
                scrollBottomBtn.classList.add('hidden');
            }
        });

        scrollBottomBtn.addEventListener('click', () => {
            storyContainer.scrollTo({ top: storyContainer.scrollHeight, behavior: 'smooth' });
        });
    }

    window.addEventListener('pywebviewready', async () => {
        loadSidebarBooks();
        loadSettings();
    });

    async function loadSettings() {
        if (!window.pywebview) return;
        const settings = await window.pywebview.api.get_settings();
        
        document.getElementById('set-api-key').value = settings.api_key;
        document.getElementById('set-temp').value = settings.temperature;
        document.getElementById('temp-val-display').textContent = settings.temperature;
        document.getElementById('set-font').value = settings.font_size;
        document.getElementById('set-language').value = settings.language || 'en';
        
        applyFontSize(settings.font_size);
        loadLanguage(settings.language || 'en');
    }

    // Settings Navigation
    document.getElementById('settings-btn').onclick = () => {
        currentBookId = null;
        editingBookId = null;
        document.querySelectorAll('.book-item-container').forEach(el => el.classList.remove('active'));
        storyScreen.classList.remove('active');
        setupScreen.classList.remove('active');
        settingsScreen.classList.add('active');
        loadSettings();
    };

    // Settings - API Key Editing
    const apiInput = document.getElementById('set-api-key');
    const apiEditBtn = document.getElementById('api-edit-btn');
    const apiSaveBtn = document.getElementById('api-save-btn');
    const apiCancelBtn = document.getElementById('api-cancel-btn');
    let originalApiKey = "";

    apiEditBtn.onclick = () => {
        originalApiKey = apiInput.value;
        apiInput.readOnly = false;
        apiInput.type = "text";
        apiInput.focus();
        apiEditBtn.style.display = 'none';
        apiSaveBtn.style.display = 'flex';
        apiCancelBtn.style.display = 'flex';
    };

    apiCancelBtn.onclick = () => {
        apiInput.value = originalApiKey;
        apiInput.readOnly = true;
        apiInput.type = "password";
        apiEditBtn.style.display = 'flex';
        apiSaveBtn.style.display = 'none';
        apiCancelBtn.style.display = 'none';
    };

    apiSaveBtn.onclick = async () => {
        const val = apiInput.value.trim();
        await window.pywebview.api.save_setting("api_key", val);
        apiInput.readOnly = true;
        apiInput.type = "password";
        apiEditBtn.style.display = 'flex';
        apiSaveBtn.style.display = 'none';
        apiCancelBtn.style.display = 'none';
    };

    // Settings - Other
    document.getElementById('set-temp').addEventListener('input', async (e) => {
        const val = parseFloat(e.target.value);
        document.getElementById('temp-val-display').textContent = val.toFixed(1);
        await window.pywebview.api.save_setting("temperature", val);
    });

    document.getElementById('set-font').addEventListener('change', async (e) => {
        const val = e.target.value;
        applyFontSize(val);
        await window.pywebview.api.save_setting("font_size", val);
    });

    document.getElementById('set-language').addEventListener('change', async (e) => {
        const val = e.target.value;
        loadLanguage(val);
        await window.pywebview.api.save_setting("language", val);
    });

    async function loadLanguage(lang) {
        try {
            const response = await fetch(`locales/${lang}.json`);
            currentLangData = await response.json();
            
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (currentLangData[key]) el.innerHTML = currentLangData[key];
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (currentLangData[key]) el.placeholder = currentLangData[key];
            });
            document.querySelectorAll('[data-i18n-title]').forEach(el => {
                const key = el.getAttribute('data-i18n-title');
                if (currentLangData[key]) el.title = currentLangData[key];
            });
        } catch (e) {
            console.error("Failed to load language file:", e);
        }
    }

    function applyFontSize(size) {
        document.body.classList.remove('font-small', 'font-large');
        if (size === 'small') document.body.classList.add('font-small');
        if (size === 'large') document.body.classList.add('font-large');
    }

    async function loadSidebarBooks() {
        if (!window.pywebview) return;
        const books = await window.pywebview.api.get_books();
        bookList.innerHTML = '';
        books.forEach(book => {
            const container = document.createElement('div');
            container.className = `book-item-container ${currentBookId === book.id ? 'active' : ''}`;
            
            const div = document.createElement('div');
            div.className = 'book-item';
            div.textContent = book.title;
            div.onclick = () => openBook(book.id, container);
            
            const actions = document.createElement('div');
            actions.className = 'book-actions';
            
            const editBtn = document.createElement('button');
            editBtn.className = 'action-btn';
            editBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
            editBtn.onclick = (e) => { e.stopPropagation(); startEditBook(book.id); };
            
            const delBtn = document.createElement('button');
            delBtn.className = 'action-btn delete';
            delBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';
            delBtn.onclick = (e) => { e.stopPropagation(); confirmDelete(book.id, book.title); };
            
            actions.appendChild(editBtn);
            actions.appendChild(delBtn);
            container.appendChild(div);
            container.appendChild(actions);
            bookList.appendChild(container);
        });
    }

    // Modal Logic
    function confirmDelete(id, title) {
        document.getElementById('modal-title').textContent = 'Видалення книги';
        document.getElementById('modal-desc').textContent = `Ви дійсно хочете видалити історію "${title}"? Цю дію неможливо скасувати.`;
        modal.classList.add('active');
        
        document.getElementById('modal-confirm').onclick = async () => {
            if (window.pywebview) {
                await window.pywebview.api.delete_book(id);
                if (currentBookId === id) {
                    currentBookId = null;
                    document.getElementById('new-book-btn').click();
                }
                loadSidebarBooks();
            }
            modal.classList.remove('active');
        };
        document.getElementById('modal-cancel').onclick = () => modal.classList.remove('active');
    }

    async function openBook(id, element) {
        if (isGenerating) return;
        document.querySelectorAll('.book-item-container').forEach(el => el.classList.remove('active'));
        if (element) element.classList.add('active');
        currentBookId = id;
        editingBookId = null;

        setupScreen.classList.remove('active');
        settingsScreen.classList.remove('active');
        storyScreen.classList.add('active');
        storyContainer.innerHTML = '';
        
        document.getElementById('current-book-title').textContent = currentLangData['sidebar_memory_loading'] || "Завантаження...";
        document.getElementById('current-annotation').textContent = "...";
        addLoadingIndicator();

        const data = await window.pywebview.api.load_book(id);
        removeLoadingIndicator();
        
        if (data.error) {
            addStorySegment(data.error, 'system');
            return;
        }

        document.getElementById('current-book-title').textContent = data.cfg.title;
        document.getElementById('current-annotation').textContent = data.cfg.annotation || "Немає анотації";

        if (data.history && data.history.length > 0) {
            data.history.forEach((h, index) => {
                if (h.role !== 'system') {
                    addStorySegment(h.text, h.role === 'model' ? 'system' : 'user');
                    // Render options if this is the latest AI message
                    if (h.role === 'model' && h.options && h.options.length === 2 && index === data.history.length - 1) {
                        renderChoices(h.options[0], h.options[1]);
                    }
                }
            });
        }
    }

    document.getElementById('new-book-btn').onclick = () => {
        if (isGenerating) return;
        currentBookId = null;
        editingBookId = null;
        document.querySelectorAll('.book-item-container').forEach(el => el.classList.remove('active'));
        storyScreen.classList.remove('active');
        settingsScreen.classList.remove('active');
        setupScreen.classList.add('active');
        
        document.getElementById('setup-title-text').innerHTML = `<span data-i18n="setup_title">${currentLangData["setup_title"] || "Новий Всесвіт"}</span> <span class="accent">.</span>`;
        
        const subtitleEl = document.getElementById('setup-subtitle');
        subtitleEl.setAttribute('data-i18n', 'setup_subtitle');
        subtitleEl.textContent = currentLangData["setup_subtitle"] || 'Налаштуйте деталі вашої майбутньої книги';
        
        const startBtnEl = document.getElementById('start-btn-text');
        startBtnEl.setAttribute('data-i18n', 'setup_start_btn');
        startBtnEl.textContent = currentLangData["setup_start_btn"] || 'Розпочати написання';
        
        clearForm();
    };

    async function startEditBook(id) {
        if (isGenerating) return;
        editingBookId = id;
        const data = await window.pywebview.api.load_book(id);
        if(data.error) return;
        
        document.querySelectorAll('.book-item-container').forEach(el => el.classList.remove('active'));
        storyScreen.classList.remove('active');
        settingsScreen.classList.remove('active');
        setupScreen.classList.add('active');
        
        document.getElementById('setup-title-text').innerHTML = `<span data-i18n="setup_title_edit">${currentLangData["setup_title_edit"] || "Редагування"}</span> <span class="accent">.</span>`;
        
        const subtitleEl = document.getElementById('setup-subtitle');
        subtitleEl.setAttribute('data-i18n', 'setup_subtitle_edit');
        subtitleEl.textContent = currentLangData["setup_subtitle_edit"] || 'Змініть налаштування існуючої книги';
        
        const startBtnEl = document.getElementById('start-btn-text');
        startBtnEl.setAttribute('data-i18n', 'setup_start_btn_edit');
        startBtnEl.textContent = currentLangData["setup_start_btn_edit"] || 'Зберегти зміни';
        
        const cfg = data.cfg;
        document.getElementById('cfg-title').value = cfg.title || '';
        document.getElementById('cfg-genre').value = cfg.genre || '';
        document.getElementById('cfg-tone').value = cfg.tone || '';
        document.getElementById('cfg-style').value = cfg.style || 'Від 1-ї особи';
        document.getElementById('cfg-pacing').value = cfg.pacing || '';
        document.getElementById('cfg-rules').value = cfg.rules || '';
        document.getElementById('cfg-synopsis').value = cfg.synopsis || '';
        document.getElementById('cfg-setting').value = cfg.setting || '';
        document.getElementById('cfg-scenario').value = cfg.scenario || '';
        
        const container = document.getElementById('characters-container');
        container.innerHTML = '';
        if (cfg.characters) {
            cfg.characters.forEach(c => {
                document.getElementById('add-char-btn').click();
                const cards = container.querySelectorAll('.character-card');
                const last = cards[cards.length - 1];
                last.querySelector('.char-name').value = c.name;
                last.querySelector('.char-role').value = c.role;
                last.querySelector('.char-desc').value = c.desc;
            });
        }
    }

    function clearForm() {
        document.getElementById('cfg-title').value = '';
        document.getElementById('cfg-genre').value = '';
        document.getElementById('cfg-tone').value = '';
        document.getElementById('cfg-pacing').value = '';
        document.getElementById('cfg-rules').value = '';
        document.getElementById('cfg-synopsis').value = '';
        document.getElementById('cfg-setting').value = '';
        document.getElementById('cfg-scenario').value = '';
        document.getElementById('characters-container').innerHTML = '';
    }

    // Dynamic Characters
    document.getElementById('add-char-btn').onclick = () => {
        const container = document.getElementById('characters-container');
        const card = document.createElement('div');
        card.className = 'character-card';
        card.innerHTML = `
            <button class="char-remove" onclick="this.parentElement.remove()">✕</button>
            <div class="grid-2">
                <div class="input-group">
                    <label>Ім'я</label>
                    <input type="text" class="char-name" placeholder="Джон Доу">
                </div>
                <div class="input-group">
                    <label>Роль</label>
                    <input type="text" class="char-role" placeholder="Детектив">
                </div>
            </div>
            <div class="input-group" style="margin-bottom:0">
                <label>Короткий опис / Характер</label>
                <textarea class="char-desc" rows="1" placeholder="Похмурий, любить каву..."></textarea>
            </div>
        `;
        container.appendChild(card);
    };

    // Start / Save Story
    document.getElementById('start-btn').onclick = async () => {
        if (isGenerating) return;
        
        const config = {
            title: document.getElementById('cfg-title').value.trim() || (editingBookId ? 'Історія' : 'Нова Історія'),
            genre: document.getElementById('cfg-genre').value.trim(),
            tone: document.getElementById('cfg-tone').value.trim(),
            style: document.getElementById('cfg-style').value,
            pacing: document.getElementById('cfg-pacing').value.trim(),
            rules: document.getElementById('cfg-rules').value.trim(),
            synopsis: document.getElementById('cfg-synopsis').value.trim(),
            setting: document.getElementById('cfg-setting').value.trim(),
            scenario: document.getElementById('cfg-scenario').value.trim(),
            characters: []
        };

        document.querySelectorAll('.character-card').forEach(card => {
            config.characters.push({
                name: card.querySelector('.char-name').value.trim(),
                role: card.querySelector('.char-role').value.trim(),
                desc: card.querySelector('.char-desc').value.trim()
            });
        });

        if (editingBookId) {
            await window.pywebview.api.edit_book(editingBookId, config);
            loadSidebarBooks();
            openBook(editingBookId, null);
            return;
        }

        setupScreen.classList.remove('active');
        storyScreen.classList.add('active');
        storyContainer.innerHTML = '';
        document.getElementById('current-book-title').textContent = config.title;
        document.getElementById('current-annotation').textContent = "Формується...";
        
        clearChoices();
        setLoadingState(true);

        if (window.pywebview) {
            const res = await window.pywebview.api.start_story(config);
            setLoadingState(false);
            if (res.error) {
                addStorySegment(res.error, 'system');
            } else {
                currentBookId = res.book_id;
                document.getElementById('current-annotation').textContent = res.annotation;
                addStorySegment(res.response, 'system');
                if (res.options && res.options.length === 2) {
                    renderChoices(res.options[0], res.options[1]);
                }
                loadSidebarBooks(); 
            }
        }
    };

    // Interaction handling
    sendBtn.onclick = () => sendAction(userInput.value, false);
    
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { 
            e.preventDefault(); 
            if (!isGenerating) sendAction(userInput.value, false); 
        }
    });
    userInput.addEventListener('input', function() {
        this.style.height = '45px';
        this.style.height = (this.scrollHeight) + 'px';
    });

    async function sendAction(text, isRandom) {
        if (!currentBookId || isGenerating) return;
        const trimText = text.trim();
        if (!trimText && !isRandom) return;
        
        addStorySegment(isRandom ? "Довільний вибір." : trimText, 'user');
        
        userInput.value = '';
        userInput.style.height = '45px';
        
        clearChoices();
        setLoadingState(true);
        
        if (window.pywebview) {
            const res = await window.pywebview.api.continue_story(currentBookId, trimText, isRandom);
            setLoadingState(false);
            
            if (res.error) {
                addStorySegment(res.error, 'system');
            } else {
                addStorySegment(res.response, 'system');
                if (res.options && res.options.length === 2) {
                    renderChoices(res.options[0], res.options[1]);
                }
            }
        }
    }

    function renderChoices(opt1, opt2) {
        clearChoices();
        const panel = document.createElement('div');
        panel.className = 'choices-panel';
        panel.id = 'current-choices-panel';
        
        const btn1 = document.createElement('button');
        btn1.className = 'choice-btn';
        btn1.textContent = opt1;
        btn1.onclick = () => sendAction(opt1, false);
        
        const btn2 = document.createElement('button');
        btn2.className = 'choice-btn';
        btn2.textContent = opt2;
        btn2.onclick = () => sendAction(opt2, false);
        
        const btnRandom = document.createElement('button');
        btnRandom.className = 'choice-btn random';
        btnRandom.innerHTML = '<svg width="18" height="18" style="margin-right:8px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg> Довільний вибір';
        btnRandom.onclick = () => sendAction("Довільний вибір", true);
        
        panel.appendChild(btn1);
        panel.appendChild(btn2);
        panel.appendChild(btnRandom);
        storyContainer.appendChild(panel);
        storyContainer.scrollTop = storyContainer.scrollHeight;
    }

    function clearChoices() {
        const existing = document.getElementById('current-choices-panel');
        if (existing) existing.remove();
    }

    function addStorySegment(text, type) {
        const segment = document.createElement('div');
        segment.className = `story-segment ${type}`;
        
        let htmlContent = "";
        if (type === 'user') {
            htmlContent = text.replace(/\n/g, '<br>');
        } else {
            // Use marked.js for AI output
            if (typeof marked !== 'undefined') {
                htmlContent = marked.parse(text);
            } else {
                htmlContent = text.replace(/\n/g, '<br>');
            }
        }
        
        segment.innerHTML = htmlContent;
        storyContainer.appendChild(segment);
        
        if (type === 'system') {
            buildTableOfContents();
        }
        
        setTimeout(() => storyContainer.scrollTo({ top: storyContainer.scrollHeight, behavior: 'smooth' }), 50);
    }

    function buildTableOfContents() {
        const tocContainer = document.getElementById('toc-container');
        if (!tocContainer) return;
        
        const headings = storyContainer.querySelectorAll('h1, h2');
        if (headings.length === 0) {
            tocContainer.innerHTML = '<div class="toc-empty">' + (currentLangData['sidebar_toc_empty'] || 'Глави ще не створені...') + '</div>';
            return;
        }
        
        tocContainer.innerHTML = '';
        headings.forEach((heading, index) => {
            if (!heading.id) {
                heading.id = `heading-${index}`;
            }
            
            const item = document.createElement('a');
            item.className = `toc-item ${heading.tagName.toLowerCase() === 'h1' ? 'level-1' : 'level-2'}`;
            item.textContent = heading.textContent;
            item.onclick = (e) => {
                e.preventDefault();
                heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            
            tocContainer.appendChild(item);
        });
    }

    function setLoadingState(loading) {
        isGenerating = loading;
        userInput.disabled = loading;
        sendBtn.disabled = loading;
        
        if (loading) {
            addLoadingIndicator();
        } else {
            removeLoadingIndicator();
            userInput.focus();
        }
    }

    function addLoadingIndicator() {
        const segment = document.createElement('div');
        segment.className = 'story-segment loading';
        segment.id = 'loading-indicator';
        segment.innerHTML = `<div class="dot"></div><div class="dot"></div><div class="dot"></div>`;
        storyContainer.appendChild(segment);
        storyContainer.scrollTop = storyContainer.scrollHeight;
    }
    
    function removeLoadingIndicator() {
        const ind = document.getElementById('loading-indicator');
        if (ind) ind.remove();
    }

    window.updateAnnotation = function(text) {
        document.getElementById('current-annotation').textContent = text;
    };
});
