// Toast Notification System
class ToastNotification {
    constructor() {
        this.container = this.createContainer();
    }

    createContainer() {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        return container;
    }

    show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        const titles = {
            success: 'Succès',
            error: 'Erreur',
            warning: 'Attention',
            info: 'Information'
        };

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas ${icons[type]}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${titles[type]}</div>
                <div class="toast-message">${message}</div>
            </div>
        `;

        this.container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);

        return toast;
    }
}

// Confetti Effect
class ConfettiEffect {
    constructor() {
        this.container = this.createContainer();
    }

    createContainer() {
        let container = document.querySelector('.confetti-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'confetti-container';
            document.body.appendChild(container);
        }
        return container;
    }

    launch(count = 50) {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#4CAF50', '#ff9800', '#f44336'];
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                confetti.style.animationDelay = (Math.random() * 0.5) + 's';
                
                this.container.appendChild(confetti);

                setTimeout(() => {
                    confetti.remove();
                }, 4000);
            }, i * 30);
        }
    }
}

// Scroll Reveal Animation
class ScrollReveal {
    constructor() {
        this.elements = [];
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.reveal());
        window.addEventListener('resize', () => this.reveal());
    }

    observe(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            el.classList.add('scroll-reveal');
            this.elements.push(el);
        });
        this.reveal();
    }

    reveal() {
        this.elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight * 0.85) {
                el.classList.add('revealed');
            }
        });
    }
}

// Particle System
class ParticleSystem {
    constructor() {
        this.container = this.createContainer();
        this.particles = [];
    }

    createContainer() {
        let container = document.querySelector('.particle-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'particle-container';
            document.body.insertBefore(container, document.body.firstChild);
        }
        return container;
    }

    createFloatingParticles(count = 30) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.width = (Math.random() * 4 + 2) + 'px';
            particle.style.height = particle.style.width;
            
            this.container.appendChild(particle);
            this.particles.push(particle);
        }
    }

    createCodeRain(count = 15) {
        const codeChars = ['0', '1', '{', '}', '(', ')', ';', '=', '+', '-', '*', '/', 'const', 'let', 'var'];
        
        for (let i = 0; i < count; i++) {
            const rain = document.createElement('div');
            rain.className = 'code-rain';
            rain.textContent = codeChars[Math.floor(Math.random() * codeChars.length)];
            rain.style.left = Math.random() * 100 + '%';
            rain.style.animationDelay = Math.random() * 10 + 's';
            rain.style.animationDuration = (Math.random() * 5 + 8) + 's';
            
            this.container.appendChild(rain);
            
            setTimeout(() => {
                rain.remove();
            }, 15000);
        }
    }

    createBurstEffect(x, y, count = 20) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle-burst';
            
            const angle = (Math.PI * 2 * i) / count;
            const distance = Math.random() * 100 + 50;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            
            const colors = ['#667eea', '#764ba2', '#f093fb', '#4CAF50'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            this.container.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }
    }

    createStarburstEffect(x, y, count = 30) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'starburst-particle';
            
            const angle = (Math.PI * 2 * i) / count;
            const distance = Math.random() * 150 + 80;
            const burstX = Math.cos(angle) * distance;
            const burstY = Math.sin(angle) * distance;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.setProperty('--burst-x', burstX + 'px');
            particle.style.setProperty('--burst-y', burstY + 'px');
            
            this.container.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1500);
        }
    }

    createSparkles(x, y, count = 10) {
        for (let i = 0; i < count; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle-particle';
            sparkle.style.left = (x + (Math.random() - 0.5) * 100) + 'px';
            sparkle.style.top = (y + (Math.random() - 0.5) * 100) + 'px';
            sparkle.style.animationDelay = Math.random() + 's';
            
            this.container.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 2000);
        }
    }

    clearParticles() {
        this.container.innerHTML = '';
        this.particles = [];
    }
}

// 3D Transform Effects
class Transform3D {
    constructor() {
        this.elements = [];
    }

    addTiltEffect(element) {
        element.classList.add('tilt-3d');
        
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * 15;
            const rotateY = ((centerX - x) / centerX) * 15;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    }

    addParallaxLayers(container) {
        const layers = container.querySelectorAll('[data-depth]');
        
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            layers.forEach(layer => {
                const depth = parseFloat(layer.getAttribute('data-depth')) || 0.5;
                const moveX = ((x - centerX) * depth) / 10;
                const moveY = ((y - centerY) * depth) / 10;
                
                layer.style.transform = `translateX(${moveX}px) translateY(${moveY}px)`;
            });
        });
        
        container.addEventListener('mouseleave', () => {
            layers.forEach(layer => {
                layer.style.transform = 'translateX(0) translateY(0)';
            });
        });
    }
}

// Maps each lesson-engine.js visualization to the section whose progress bar it
// contributes to. Kept here (not in lesson-engine.js) so the engine stays reusable
// without knowing anything about this site's section structure.
const LESSON_TO_SECTION = {
    'arrays-reference-sharing': 'arrays',
    'array-map': 'arrays',
    'array-reduce': 'arrays',
    'strings-immutability': 'strings',
    'variables-primitive-copy': 'variables',
    'closures-in-loops': 'variables',
    'loops-stepping': 'variables',
    'objects-this-binding': 'objects',
    'objects-shallow-copy': 'objects',
    'call-stack': 'arrow',
    'event-loop': 'arrow',
    'dom-events-bubbling': 'arrow'
};

// Main Application Logic
class JavaScriptLearningApp {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.progress = JSON.parse(localStorage.getItem('progress')) || this.initProgress();
        this.completedLessons = new Set(JSON.parse(localStorage.getItem('completedLessons')) || []);
        this.toast = new ToastNotification();
        this.confetti = new ConfettiEffect();
        this.scrollReveal = new ScrollReveal();
        this.particles = new ParticleSystem();
        this.transform3d = new Transform3D();
        this.init();
    }

    initProgress() {
        return {
            variables: { completed: false, percent: 0 },
            strings: { completed: false, percent: 0 },
            arrays: { completed: false, percent: 0 },
            objects: { completed: false, percent: 0 },
            arrow: { completed: false, percent: 0 }
        };
    }

    init() {
        this.applyTheme();
        this.setupEventListeners();
        this.updateProgressDisplay();
        this.setupAnimations();
    }

    setupAnimations() {
        // Add ripple effect to all buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn-primary, .try-button, .btn-playground')) {
                this.addRippleEffect(e.target, e);
            }
        });

        // Observe elements for scroll reveal
        setTimeout(() => {
            this.scrollReveal.observe('.article-content h2');
            this.scrollReveal.observe('.article-content h3');
            this.scrollReveal.observe('.code-example');
            this.scrollReveal.observe('.info-card');
        }, 500);

        // Initialize particle system (floating particles)
        this.particles.createFloatingParticles(25);

        // Add 3D tilt effect to feature cards
        document.querySelectorAll('.feature-card').forEach(card => {
            this.transform3d.addTiltEffect(card);
        });

        // Add 3D tilt effect to info cards
        document.querySelectorAll('.info-card').forEach(card => {
            this.transform3d.addTiltEffect(card);
        });

        // Add particle burst on feature card click
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const rect = card.getBoundingClientRect();
                const x = rect.left + rect.width / 2;
                const y = rect.top + rect.height / 2;
                this.particles.createBurstEffect(x, y, 15);
            });
        });

        // Add sparkles on successful code execution
        const runCodeBtn = document.getElementById('runCode');
        if (runCodeBtn) {
            const originalClick = runCodeBtn.onclick;
            runCodeBtn.addEventListener('click', (e) => {
                setTimeout(() => {
                    const output = document.getElementById('codeOutput');
                    if (output && !output.textContent.includes('❌')) {
                        const rect = runCodeBtn.getBoundingClientRect();
                        this.particles.createSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
                    }
                }, 100);
            });
        }
    }

    addRippleEffect(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.className = 'ripple-effect';

        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }

    setupEventListeners() {
        // Lesson completion (lesson-engine.js dispatches this on document)
        document.addEventListener('lesson:completed', (e) => {
            this.markLessonCompleted(e.detail.lessonId);
        });

        // Mobile Menu Toggle
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebarOverlay');
        
        mobileMenuToggle.addEventListener('click', () => {
            this.toggleSidebar();
        });
        
        sidebarOverlay.addEventListener('click', () => {
            this.closeSidebar();
        });

        // Theme Toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Progress Button
        document.getElementById('progressBtn').addEventListener('click', () => {
            this.openProgressModal();
        });

        // Playground
        document.getElementById('openPlayground').addEventListener('click', () => {
            this.openPlayground();
        });

        document.getElementById('playgroundCard').addEventListener('click', () => {
            this.openPlayground();
        });

        document.getElementById('closePlayground').addEventListener('click', () => {
            this.closeModal('playgroundModal');
        });

        document.getElementById('closeProgress').addEventListener('click', () => {
            this.closeModal('progressModal');
        });

        // Run Code
        document.getElementById('runCode').addEventListener('click', () => {
            this.runCode();
        });

        // Clear Output
        document.getElementById('clearOutput').addEventListener('click', () => {
            this.clearOutput();
        });

        // Feature Card Navigation
        document.querySelectorAll('.feature-card[data-navigate]').forEach(card => {
            card.addEventListener('click', (e) => {
                const section = card.getAttribute('data-navigate');
                this.loadSection(section);
                
                // Close sidebar on mobile
                if (window.innerWidth <= 1024) {
                    this.closeSidebar();
                }
            });
        });

        // Sidebar Navigation
        document.querySelectorAll('.sidebar-nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                const anchor = link.getAttribute('data-anchor') || '';
                this.loadSection(section, anchor);
                
                // Update active state
                document.querySelectorAll('.sidebar-nav a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Close sidebar on mobile after selection
                if (window.innerWidth <= 1024) {
                    this.closeSidebar();
                }
            });
        });

        // Close modals on outside click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter to run code
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                const playgroundModal = document.getElementById('playgroundModal');
                if (playgroundModal.classList.contains('active')) {
                    this.runCode();
                }
            }
            // Escape to close modals
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.active').forEach(modal => {
                    this.closeModal(modal.id);
                });
            }
        });
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('theme', this.currentTheme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        const icon = document.querySelector('#themeToggle i');
        icon.className = this.currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const toggleBtn = document.getElementById('mobileMenuToggle');
        
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        toggleBtn.classList.toggle('active');
        
        // Change icon
        const icon = toggleBtn.querySelector('i');
        if (sidebar.classList.contains('active')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    }

    closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const toggleBtn = document.getElementById('mobileMenuToggle');
        
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        toggleBtn.classList.remove('active');
        
        const icon = toggleBtn.querySelector('i');
        icon.className = 'fas fa-bars';
    }

    openPlayground() {
        document.getElementById('playgroundModal').classList.add('active');
        // Initialize syntax highlighting
        this.initSyntaxHighlighting();
    }

    initSyntaxHighlighting() {
        const editor = document.getElementById('codeEditor');
        const highlightedCode = document.getElementById('highlightedCode');
        const codeHighlight = document.getElementById('codeHighlight');
        
        if (!editor || !highlightedCode) return;
        
        // Initial highlight
        this.updateHighlight(editor.value);
        
        // Sync highlighting on input
        editor.addEventListener('input', (e) => {
            this.updateHighlight(e.target.value);
        });
        
        // Sync scroll position
        editor.addEventListener('scroll', () => {
            codeHighlight.scrollTop = editor.scrollTop;
            codeHighlight.scrollLeft = editor.scrollLeft;
        });
        
        // Handle tab key
        editor.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = editor.selectionStart;
                const end = editor.selectionEnd;
                editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
                editor.selectionStart = editor.selectionEnd = start + 4;
                this.updateHighlight(editor.value);
            }
        });
    }

    updateHighlight(code) {
        const highlightedCode = document.getElementById('highlightedCode');
        if (!highlightedCode) return;
        
        // Add a trailing newline to fix scroll sync
        const highlighted = this.highlightSyntax(code) + '\n';
        highlightedCode.innerHTML = highlighted;
    }

    highlightSyntax(code) {
        if (!code) return '';
        
        // Escape HTML first
        let escaped = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        // Token patterns for JavaScript syntax highlighting
        const patterns = [
            // Multi-line comments
            {
                pattern: /(\/\*[\s\S]*?\*\/)/g,
                className: 'syntax-comment'
            },
            // Single-line comments
            {
                pattern: /(\/\/[^\n]*)/g,
                className: 'syntax-comment'
            },
            // Template literals with expressions
            {
                pattern: /(`(?:[^`\\]|\\.|(\$\{[^}]*\}))*`)/g,
                replacement: (match) => {
                    // Highlight template string and variables inside
                    return match.replace(/(\$\{[^}]*\})/g, '<span class="syntax-template-variable">$1</span>')
                               .replace(/^`|`$/g, (m) => `<span class="syntax-string">${m}</span>`);
                },
                isFunction: true
            },
            // Strings (double quotes)
            {
                pattern: /("(?:[^"\\]|\\.)*")/g,
                className: 'syntax-string'
            },
            // Strings (single quotes)
            {
                pattern: /('(?:[^'\\]|\\.)*')/g,
                className: 'syntax-string'
            },
            // Regular expressions
            {
                pattern: /(\/(?:[^\/\\]|\\.)+\/[gimsuy]*)/g,
                className: 'syntax-regex'
            },
            // Numbers
            {
                pattern: /\b(\d+\.?\d*|0x[a-fA-F0-9]+|0b[01]+|0o[0-7]+)\b/g,
                className: 'syntax-number'
            },
            // Keywords
            {
                pattern: /\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|new|delete|typeof|instanceof|in|of|class|extends|super|static|get|set|async|await|import|export|default|from|as|yield)\b/g,
                className: 'syntax-keyword'
            },
            // Boolean and special values
            {
                pattern: /\b(true|false|null|undefined|NaN|Infinity)\b/g,
                className: 'syntax-boolean'
            },
            // Built-in objects
            {
                pattern: /\b(console|Math|JSON|Array|Object|String|Number|Boolean|Date|RegExp|Error|Promise|Map|Set|Symbol|Proxy|Reflect|document|window|localStorage|sessionStorage)\b/g,
                className: 'syntax-builtin'
            },
            // Function calls
            {
                pattern: /\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,
                replacement: '<span class="syntax-function">$1</span>('
            },
            // Method calls (after dot)
            {
                pattern: /\.([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,
                replacement: '.<span class="syntax-method">$1</span>('
            },
            // Properties (after dot, not followed by parenthesis)
            {
                pattern: /\.([a-zA-Z_$][a-zA-Z0-9_$]*)(?!\s*\()/g,
                replacement: '.<span class="syntax-property">$1</span>'
            },
            // Class names (PascalCase)
            {
                pattern: /\b([A-Z][a-zA-Z0-9_$]*)\b/g,
                className: 'syntax-class'
            },
            // Arrow functions
            {
                pattern: /(=&gt;)/g,
                className: 'syntax-operator'
            },
            // Operators
            {
                pattern: /([+\-*/%=!&|<>^~?:]+)/g,
                className: 'syntax-operator'
            }
        ];

        // Process patterns (we need to be careful about order and overlapping)
        let result = escaped;
        
        // First, protect comments and strings by replacing them with placeholders
        const placeholders = [];
        let placeholderIndex = 0;
        
        // Replace comments
        result = result.replace(/(\/\*[\s\S]*?\*\/)/g, (match) => {
            const placeholder = `__PLACEHOLDER_${placeholderIndex++}__`;
            placeholders.push({ placeholder, html: `<span class="syntax-comment">${match}</span>` });
            return placeholder;
        });
        
        result = result.replace(/(\/\/[^\n]*)/g, (match) => {
            const placeholder = `__PLACEHOLDER_${placeholderIndex++}__`;
            placeholders.push({ placeholder, html: `<span class="syntax-comment">${match}</span>` });
            return placeholder;
        });
        
        // Replace template literals
        result = result.replace(/(`(?:[^`\\]|\\.)*`)/g, (match) => {
            const placeholder = `__PLACEHOLDER_${placeholderIndex++}__`;
            // Highlight ${...} inside template
            const highlighted = match.replace(/(\$\{[^}]*\})/g, '</span><span class="syntax-template-variable">$1</span><span class="syntax-template-string">');
            placeholders.push({ placeholder, html: `<span class="syntax-template-string">${highlighted}</span>` });
            return placeholder;
        });
        
        // Replace strings
        result = result.replace(/("(?:[^"\\]|\\.)*")/g, (match) => {
            const placeholder = `__PLACEHOLDER_${placeholderIndex++}__`;
            placeholders.push({ placeholder, html: `<span class="syntax-string">${match}</span>` });
            return placeholder;
        });
        
        result = result.replace(/('(?:[^'\\]|\\.)*')/g, (match) => {
            const placeholder = `__PLACEHOLDER_${placeholderIndex++}__`;
            placeholders.push({ placeholder, html: `<span class="syntax-string">${match}</span>` });
            return placeholder;
        });
        
        // Now apply other patterns
        // Numbers
        result = result.replace(/\b(\d+\.?\d*|0x[a-fA-F0-9]+|0b[01]+|0o[0-7]+)\b/g, 
            '<span class="syntax-number">$1</span>');
        
        // Keywords
        result = result.replace(/\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|new|delete|typeof|instanceof|in|of|class|extends|super|static|get|set|async|await|import|export|default|from|as|yield)\b/g, 
            '<span class="syntax-keyword">$1</span>');
        
        // Boolean and special values
        result = result.replace(/\b(true|false|null|undefined|NaN|Infinity)\b/g, 
            '<span class="syntax-boolean">$1</span>');
        
        // Built-in objects
        result = result.replace(/\b(console|Math|JSON|Array|Object|String|Number|Boolean|Date|RegExp|Error|Promise|Map|Set|Symbol|Proxy|Reflect|document|window|localStorage|sessionStorage)\b/g, 
            '<span class="syntax-builtin">$1</span>');
        
        // Function/method calls and properties
        result = result.replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g, 
            '<span class="syntax-function">$1</span>(');
        
        result = result.replace(/\.([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g, 
            '.<span class="syntax-method">$1</span>(');
        
        result = result.replace(/\.([a-zA-Z_$][a-zA-Z0-9_$]*)(?!\s*\(|\s*<)/g, 
            '.<span class="syntax-property">$1</span>');
        
        // Arrow function
        result = result.replace(/(=&gt;)/g, '<span class="syntax-operator">$1</span>');
        
        // Restore placeholders
        for (const { placeholder, html } of placeholders) {
            result = result.replace(placeholder, html);
        }
        
        return result;
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    async runCode() {
        const code = document.getElementById('codeEditor').value;
        const output = document.getElementById('codeOutput');

        if (!code.trim()) {
            this.toast.show('Veuillez entrer du code à exécuter', 'warning');
            return;
        }

        // Clear previous output
        output.innerHTML = '';

        // Runs in a Worker (sandbox-runner.js / sandbox-worker.js): isolated from the
        // page's DOM and app state, and a boucle infinie gets terminated automatically
        // after SandboxRunner.TIMEOUT_MS instead of freezing this tab (the old eval()
        // here had no such protection).
        const result = await window.SandboxRunner.runSandboxed(code);
        const outputLines = result.logs.map(line => ({ type: line.type, content: line.text }));

        if (result.ok) {
            this.toast.show('Code exécuté avec succès!', 'success', 2000);
        } else {
            const errorAnalysis = this.analyzeError(result.error, code);

            outputLines.push({ type: 'error', content: `❌ ${result.error.message}` });
            outputLines.push({
                type: 'error-explanation',
                content: `\n📖 EXPLICATION DE L'ERREUR:\n${errorAnalysis.explanation}`
            });
            outputLines.push({
                type: 'error-solution',
                content: `\n💡 SOLUTION (Bonnes Pratiques):\n${errorAnalysis.solution}`
            });
            if (errorAnalysis.correctedCode) {
                outputLines.push({
                    type: 'error-code',
                    content: `\n✅ EXEMPLE CORRIGÉ:\n${errorAnalysis.correctedCode}`
                });
            }

            this.toast.show(result.timedOut ? 'Code arrêté (trop long)' : 'Erreur dans votre code', 'error');
        }

        // Display output
        if (outputLines.length === 0) {
            output.innerHTML = '<div class="output-line">✅ Code exécuté avec succès (pas de sortie)</div>';
        } else {
            outputLines.forEach(line => {
                const div = document.createElement('div');
                div.className = `output-line ${line.type}`;
                div.textContent = line.content;
                output.appendChild(div);
            });
        }
    }

    analyzeError(error, code) {
        const errorMessage = error.message.toLowerCase();
        const errorName = error.name;
        
        // Error patterns database with explanations and solutions
        const errorPatterns = [
            // ═══════════════════════════════════════════════════════════════
            // REFERENCE ERRORS
            // ═══════════════════════════════════════════════════════════════
            // Checked BEFORE the generic "is not defined" pattern below (first
            // match wins): document/window/navigator aren't undeclared variables
            // here, they genuinely don't exist - this code runs in a Web Worker
            // sandbox (sandbox-worker.js), which has no DOM by design. Telling the
            // learner to "declare the variable" would be actively misleading for
            // the site's DOM/events examples.
            {
                pattern: /^(document|window|navigator|localStorage|alert|location) is not defined/i,
                type: 'ReferenceError',
                getExplanation: (match) => `"${match[1]}" n'existe pas ici : ce code tourne dans un bac à sable isolé (Web Worker) qui n'a pas accès à la page web (ni DOM, ni navigateur).\n` +
                    `C'est volontaire : ça protège la page pendant que ton code s'exécute.`,
                getSolution: () => `Le terrain de jeu est fait pour la logique JavaScript pure (variables, tableaux, objets, fonctions...), pas pour manipuler une vraie page.\n` +
                    `Pour du code qui touche au DOM (document.getElementById, addEventListener...), utilise la visualisation de la leçon plutôt que le bouton "Essayer".`,
                getCorrectedCode: null
            },
            {
                pattern: /(\w+) is not defined/i,
                type: 'ReferenceError',
                getExplanation: (match) => `La variable ou fonction "${match[1]}" n'existe pas dans ce contexte.\n` +
                    `Cela arrive quand:\n` +
                    `  • La variable n'a jamais été déclarée\n` +
                    `  • Le nom est mal orthographié (attention aux majuscules/minuscules)\n` +
                    `  • La variable est utilisée avant sa déclaration\n` +
                    `  • La variable est déclarée dans un autre bloc (scope)`,
                getSolution: (match) => `1. Déclarez la variable avant de l'utiliser:\n` +
                    `   let ${match[1]} = valeur;\n\n` +
                    `2. Vérifiez l'orthographe (JavaScript est sensible à la casse)\n\n` +
                    `3. Utilisez 'const' pour les valeurs constantes:\n` +
                    `   const ${match[1]} = valeur;\n\n` +
                    `4. Vérifiez que la variable est dans le bon scope (bloc)`,
                getCorrectedCode: (match, code) => {
                    const varName = match[1];
                    if (code.includes(`console.log(${varName})`)) {
                        return `// Déclarer avant d'utiliser\nlet ${varName} = "valeur";\nconsole.log(${varName});`;
                    }
                    return `let ${varName} = "valeur"; // Déclaration nécessaire`;
                }
            },
            {
                pattern: /cannot access '(\w+)' before initialization/i,
                type: 'ReferenceError',
                getExplanation: (match) => `Vous essayez d'accéder à "${match[1]}" avant qu'elle soit initialisée.\n` +
                    `C'est la "Temporal Dead Zone" (TDZ) de let/const:\n` +
                    `  • La variable existe mais n'est pas encore accessible\n` +
                    `  • Contrairement à 'var', let/const ne sont pas "hoistées" de la même façon`,
                getSolution: (match) => `1. Déplacez l'utilisation APRÈS la déclaration:\n\n` +
                    `   // ❌ Incorrect\n` +
                    `   console.log(${match[1]}); // Erreur!\n` +
                    `   let ${match[1]} = 5;\n\n` +
                    `   // ✅ Correct\n` +
                    `   let ${match[1]} = 5;\n` +
                    `   console.log(${match[1]}); // OK!`,
                getCorrectedCode: (match) => `// Toujours déclarer AVANT d'utiliser\nlet ${match[1]} = "valeur";\nconsole.log(${match[1]});`
            },

            // ═══════════════════════════════════════════════════════════════
            // SYNTAX ERRORS
            // ═══════════════════════════════════════════════════════════════
            {
                pattern: /unexpected token/i,
                type: 'SyntaxError',
                getExplanation: () => `JavaScript a trouvé un caractère ou symbole inattendu.\n` +
                    `Causes fréquentes:\n` +
                    `  • Parenthèse, accolade ou crochet manquant\n` +
                    `  • Virgule oubliée dans un objet ou tableau\n` +
                    `  • Point-virgule mal placé\n` +
                    `  • Guillemets non fermés`,
                getSolution: () => `1. Vérifiez que chaque ( a son )\n` +
                    `2. Vérifiez que chaque { a son }\n` +
                    `3. Vérifiez que chaque [ a son ]\n` +
                    `4. Vérifiez les virgules dans les objets/tableaux:\n\n` +
                    `   // ❌ Incorrect\n` +
                    `   let obj = { a: 1 b: 2 };\n\n` +
                    `   // ✅ Correct\n` +
                    `   let obj = { a: 1, b: 2 };`,
                getCorrectedCode: () => null
            },
            {
                pattern: /missing \) after argument list/i,
                type: 'SyntaxError',
                getExplanation: () => `Il manque une parenthèse fermante ')' dans un appel de fonction.\n` +
                    `Cela arrive quand:\n` +
                    `  • Vous avez oublié de fermer les parenthèses\n` +
                    `  • Vous avez des parenthèses imbriquées mal équilibrées`,
                getSolution: () => `Comptez vos parenthèses ouvrantes et fermantes:\n\n` +
                    `   // ❌ Incorrect\n` +
                    `   console.log("Hello";\n\n` +
                    `   // ✅ Correct\n` +
                    `   console.log("Hello");`,
                getCorrectedCode: () => `console.log("Hello"); // N'oubliez pas la parenthèse fermante!`
            },
            {
                pattern: /unterminated string literal/i,
                type: 'SyntaxError',
                getExplanation: () => `Une chaîne de caractères n'est pas fermée correctement.\n` +
                    `Cela arrive quand:\n` +
                    `  • Un guillemet de fermeture est manquant\n` +
                    `  • Le type de guillemet ne correspond pas (simple vs double)`,
                getSolution: () => `Assurez-vous de fermer les chaînes avec le même type de guillemet:\n\n` +
                    `   // ❌ Incorrect\n` +
                    `   let texte = "Bonjour;\n` +
                    `   let texte = "Bonjour';\n\n` +
                    `   // ✅ Correct\n` +
                    `   let texte = "Bonjour";\n` +
                    `   let texte = 'Bonjour';`,
                getCorrectedCode: () => `let texte = "Bonjour le monde"; // Guillemets identiques`
            },
            {
                pattern: /invalid or unexpected token/i,
                type: 'SyntaxError',
                getExplanation: () => `JavaScript a rencontré un caractère invalide ou inattendu.\n` +
                    `Causes possibles:\n` +
                    `  • Caractères spéciaux copiés depuis Word ou un autre éditeur\n` +
                    `  • Guillemets "typographiques" au lieu de "droits"\n` +
                    `  • Caractères invisibles dans le code`,
                getSolution: () => `1. Retapez les guillemets manuellement (" ou ')\n` +
                    `2. Évitez de copier/coller depuis Word ou des PDFs\n` +
                    `3. Utilisez des guillemets droits, pas typographiques:\n\n` +
                    `   // ❌ Incorrect (guillemets typographiques)\n` +
                    `   let x = "texte";\n\n` +
                    `   // ✅ Correct (guillemets droits)\n` +
                    `   let x = "texte";`,
                getCorrectedCode: () => null
            },

            // ═══════════════════════════════════════════════════════════════
            // TYPE ERRORS
            // ═══════════════════════════════════════════════════════════════
            {
                pattern: /(\w+) is not a function/i,
                type: 'TypeError',
                getExplanation: (match) => `"${match[1]}" n'est pas une fonction, donc on ne peut pas l'appeler avec ().\n` +
                    `Causes fréquentes:\n` +
                    `  • La variable contient une valeur (nombre, chaîne...) pas une fonction\n` +
                    `  • Le nom de la méthode est mal orthographié\n` +
                    `  • La méthode n'existe pas pour ce type de données`,
                getSolution: (match) => `1. Vérifiez le type de votre variable:\n` +
                    `   console.log(typeof ${match[1]});\n\n` +
                    `2. Vérifiez l'orthographe de la méthode:\n` +
                    `   // ❌ array.lenght (incorrect)\n` +
                    `   // ✅ array.length (correct)\n\n` +
                    `3. Assurez-vous que la méthode existe pour ce type`,
                getCorrectedCode: (match) => `// Vérifiez que c'est bien une fonction\nfunction ${match[1]}() {\n  return "Je suis une fonction";\n}\n${match[1]}(); // Maintenant ça marche!`
            },
            {
                pattern: /cannot read propert(?:y|ies) (of|'(\w+)' of) (undefined|null)/i,
                type: 'TypeError',
                getExplanation: () => `Vous essayez d'accéder à une propriété d'une valeur undefined ou null.\n` +
                    `C'est l'une des erreurs les plus fréquentes en JavaScript!\n` +
                    `Causes:\n` +
                    `  • L'objet n'a pas été initialisé\n` +
                    `  • Une fonction retourne undefined\n` +
                    `  • L'accès à un tableau avec un index invalide`,
                getSolution: () => `1. Vérifiez que l'objet existe avant d'y accéder:\n` +
                    `   if (obj && obj.propriete) { ... }\n\n` +
                    `2. Utilisez l'opérateur de chaînage optionnel (?.):\n` +
                    `   let valeur = obj?.propriete?.sousPropriete;\n\n` +
                    `3. Définissez une valeur par défaut:\n` +
                    `   let valeur = obj?.propriete ?? "défaut";`,
                getCorrectedCode: () => `// Utiliser le chaînage optionnel\nlet utilisateur = { nom: "Alice" };\nconsole.log(utilisateur?.adresse?.ville ?? "Ville non définie");`
            },
            {
                pattern: /cannot set propert(?:y|ies)/i,
                type: 'TypeError',
                getExplanation: () => `Vous essayez de modifier une propriété sur undefined ou null.\n` +
                    `L'objet n'existe pas, donc on ne peut pas lui ajouter de propriétés.`,
                getSolution: () => `Initialisez l'objet avant de lui assigner des propriétés:\n\n` +
                    `   // ❌ Incorrect\n` +
                    `   let obj;\n` +
                    `   obj.nom = "Alice"; // Erreur!\n\n` +
                    `   // ✅ Correct\n` +
                    `   let obj = {}; // Initialiser d'abord!\n` +
                    `   obj.nom = "Alice"; // OK!`,
                getCorrectedCode: () => `let obj = {}; // Toujours initialiser l'objet\nobj.nom = "Alice";\nconsole.log(obj);`
            },
            {
                pattern: /assignment to constant variable/i,
                type: 'TypeError',
                getExplanation: () => `Vous essayez de modifier une variable déclarée avec 'const'.\n` +
                    `Les constantes ne peuvent pas être réassignées après leur déclaration.`,
                getSolution: () => `1. Si la valeur doit changer, utilisez 'let':\n` +
                    `   let compteur = 0;\n` +
                    `   compteur = 1; // OK!\n\n` +
                    `2. Si c'est un objet/tableau, vous pouvez modifier ses propriétés:\n` +
                    `   const arr = [1, 2, 3];\n` +
                    `   arr.push(4); // OK! (modification interne)\n` +
                    `   arr = [5, 6]; // ❌ Erreur! (réassignation)`,
                getCorrectedCode: () => `// Utilisez 'let' pour les valeurs qui changent\nlet compteur = 0;\ncompteur = compteur + 1;\nconsole.log(compteur); // 1`
            },

            // ═══════════════════════════════════════════════════════════════
            // RANGE ERRORS
            // ═══════════════════════════════════════════════════════════════
            {
                pattern: /maximum call stack size exceeded/i,
                type: 'RangeError',
                getExplanation: () => `Récursion infinie! Votre fonction s'appelle elle-même sans fin.\n` +
                    `JavaScript a une limite de profondeur d'appels (stack).\n` +
                    `Causes:\n` +
                    `  • Fonction récursive sans condition d'arrêt\n` +
                    `  • Boucle infinie d'appels entre fonctions`,
                getSolution: () => `Ajoutez toujours une condition d'arrêt (cas de base):\n\n` +
                    `   // ❌ Récursion infinie\n` +
                    `   function compter(n) {\n` +
                    `     console.log(n);\n` +
                    `     compter(n + 1); // Jamais d'arrêt!\n` +
                    `   }\n\n` +
                    `   // ✅ Avec condition d'arrêt\n` +
                    `   function compter(n) {\n` +
                    `     if (n > 10) return; // Condition d'arrêt!\n` +
                    `     console.log(n);\n` +
                    `     compter(n + 1);\n` +
                    `   }`,
                getCorrectedCode: () => `// Récursion avec condition d'arrêt\nfunction factorial(n) {\n  if (n <= 1) return 1; // Cas de base!\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5)); // 120`
            },
            {
                pattern: /invalid array length/i,
                type: 'RangeError',
                getExplanation: () => `La taille du tableau est invalide.\n` +
                    `Les tableaux doivent avoir une longueur positive et entière.`,
                getSolution: () => `Utilisez une valeur entière positive:\n\n` +
                    `   // ❌ Incorrect\n` +
                    `   let arr = new Array(-5);\n` +
                    `   let arr = new Array(4.5);\n\n` +
                    `   // ✅ Correct\n` +
                    `   let arr = new Array(5);\n` +
                    `   let arr = [];`,
                getCorrectedCode: () => `let tableau = new Array(5).fill(0);\nconsole.log(tableau); // [0, 0, 0, 0, 0]`
            },

            // ═══════════════════════════════════════════════════════════════
            // OTHER COMMON ERRORS
            // ═══════════════════════════════════════════════════════════════
            {
                pattern: /unexpected end of input/i,
                type: 'SyntaxError',
                getExplanation: () => `Le code se termine de manière inattendue.\n` +
                    `Il manque probablement:\n` +
                    `  • Une accolade fermante }\n` +
                    `  • Une parenthèse fermante )\n` +
                    `  • Un crochet fermant ]`,
                getSolution: () => `Vérifiez que tous les blocs sont fermés:\n\n` +
                    `   // ❌ Incorrect\n` +
                    `   function test() {\n` +
                    `     console.log("test");\n` +
                    `   // Manque }\n\n` +
                    `   // ✅ Correct\n` +
                    `   function test() {\n` +
                    `     console.log("test");\n` +
                    `   }`,
                getCorrectedCode: () => `function test() {\n  console.log("Fonction complète");\n} // N'oubliez pas cette accolade!`
            },
            {
                pattern: /identifier.*has already been declared/i,
                type: 'SyntaxError',
                getExplanation: () => `Vous essayez de déclarer une variable qui existe déjà dans ce scope.\n` +
                    `Avec let/const, on ne peut pas redéclarer la même variable.`,
                getSolution: () => `1. Utilisez un nom différent:\n` +
                    `   let compteur1 = 0;\n` +
                    `   let compteur2 = 0;\n\n` +
                    `2. Ou réassignez sans redéclarer:\n` +
                    `   let x = 5;\n` +
                    `   x = 10; // OK! (pas de 'let' devant)`,
                getCorrectedCode: () => `let x = 5;\nx = 10; // Réassigner sans 'let'\nconsole.log(x); // 10`
            }
        ];

        // Find matching pattern
        for (const pattern of errorPatterns) {
            const match = error.message.match(pattern.pattern);
            if (match) {
                return {
                    explanation: pattern.getExplanation(match),
                    solution: pattern.getSolution(match),
                    correctedCode: pattern.getCorrectedCode ? pattern.getCorrectedCode(match, code) : null
                };
            }
        }

        // Default fallback for unknown errors
        return {
            explanation: `Type d'erreur: ${errorName}\n` +
                `Message: ${error.message}\n\n` +
                `Cette erreur peut avoir plusieurs causes. ` +
                `Vérifiez attentivement votre code ligne par ligne.`,
            solution: `Conseils généraux:\n` +
                `1. Lisez attentivement le message d'erreur\n` +
                `2. Vérifiez la syntaxe (parenthèses, accolades, virgules)\n` +
                `3. Assurez-vous que toutes les variables sont déclarées\n` +
                `4. Testez votre code par petites parties\n` +
                `5. Utilisez console.log() pour déboguer`,
            correctedCode: null
        };
    }

    clearOutput() {
        document.getElementById('codeOutput').innerHTML = '';
        document.getElementById('codeEditor').value = '';
    }

    // Used by search results for a lesson visualization: load the section, then
    // auto-open that lesson's panel so the learner lands directly in it instead of
    // just the right page. The delay lets loadSection's own content render + anchor
    // scroll (requestAnimationFrame + 100ms, see scrollToAnchor) settle first.
    openLessonById(lessonId, section, anchor) {
        this.loadSection(section, anchor);
        setTimeout(() => {
            const btn = document.querySelector(`[data-lesson-id="${lessonId}"]`);
            if (btn) btn.click();
        }, 700);
    }

    loadSection(section, anchor = null) {
        const content = document.getElementById('content');
        content.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

        // Load content from content-loader
        window.contentLoader.loadContent(section).then(html => {
            content.innerHTML = html;
            
            // Add "Try it" buttons to code examples
            this.addTryButtons();
            
            // Add internal link handlers
            this.setupInternalLinks();
            
            // Setup animations for new content
            this.setupAnimations();
            
            // Show success toast
            this.toast.show(`Section "${section}" chargée avec succès!`, 'success', 2000);
            
            // Scroll to anchor if provided, otherwise scroll to top
            if (anchor && anchor.trim() !== '') {
                // Wait for content to render properly before scrolling
                // Use requestAnimationFrame + setTimeout for reliable rendering
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        this.scrollToAnchor(anchor);
                    }, 100);
                });
            } else {
                // Scroll to top of content area
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            // Update progress
            this.updateSectionProgress(section, 50);
        }).catch(error => {
            content.innerHTML = `
                <div class="article-content">
                    <h2>❌ Erreur de chargement</h2>
                    <p>Impossible de charger le contenu. Veuillez réessayer.</p>
                    <button class="btn-primary" onclick="location.reload()">Recharger</button>
                </div>
            `;
            this.toast.show('Erreur de chargement du contenu', 'error');
        });
    }

    scrollToAnchor(anchor) {
        if (!anchor || anchor.trim() === '') return;
        
        // Normalize anchor for comparison (same logic as content-loader)
        const normalizeText = (text) => {
            return text
                .replace(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]/gu, '') // Remove emojis
                .toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // Remove accents
                .replace(/[^\w\s-]/g, '') // Remove special characters
                .replace(/\s+/g, '-') // Replace spaces with hyphens
                .replace(/^-+|-+$/g, '') // Trim leading/trailing hyphens
                .replace(/-+/g, '-'); // Replace multiple hyphens with single
        };
        
        const normalizedAnchor = normalizeText(anchor);
        
        // Try to find element by exact ID first
        let element = document.getElementById(anchor);
        
        // If not found, try normalized ID
        if (!element) {
            element = document.getElementById(normalizedAnchor);
        }
        
        // If not found, search all headings by ID or content
        if (!element) {
            const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
            
            // First pass: exact ID match
            for (const heading of headings) {
                if (heading.id === normalizedAnchor) {
                    element = heading;
                    break;
                }
            }
            
            // Second pass: ID contains anchor or anchor contains ID
            if (!element) {
                for (const heading of headings) {
                    const headingId = heading.id || '';
                    if (headingId.includes(normalizedAnchor) || normalizedAnchor.includes(headingId)) {
                        element = heading;
                        break;
                    }
                }
            }
            
            // Third pass: search by text content
            if (!element) {
                for (const heading of headings) {
                    const headingNormalized = normalizeText(heading.textContent);
                    if (headingNormalized === normalizedAnchor || 
                        headingNormalized.includes(normalizedAnchor) ||
                        normalizedAnchor.includes(headingNormalized)) {
                        element = heading;
                        break;
                    }
                }
            }
        }
        
        if (element) {
            // Calculate offset for fixed header (approximately 100px)
            const headerOffset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Highlight the element briefly with a nice animation
            element.style.backgroundColor = 'rgba(102, 126, 234, 0.2)';
            element.style.borderRadius = '8px';
            element.style.padding = '8px';
            element.style.marginLeft = '-8px';
            element.style.transition = 'all 0.5s ease';
            element.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.3)';
            
            setTimeout(() => {
                element.style.backgroundColor = '';
                element.style.padding = '';
                element.style.marginLeft = '';
                element.style.boxShadow = '';
            }, 2500);
        } else {
            // If anchor not found, don't scroll anywhere - stay where we are
            console.warn(`Anchor not found: ${anchor} (normalized: ${normalizedAnchor})`);
        }
    }

    setupInternalLinks() {
        // Handle all internal links within the content
        const contentArea = document.querySelector('.article-content');
        if (!contentArea) return;

        const links = contentArea.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const anchor = link.getAttribute('href').substring(1);
                this.scrollToAnchor(anchor);
            });
        });
    }

    addTryButtons() {
        const codeBlocks = document.querySelectorAll('pre code');
        codeBlocks.forEach(block => {
            const pre = block.parentElement;
            if (pre.querySelector('.try-button')) return; // Already has button

            const button = document.createElement('button');
            button.className = 'try-button';
            button.innerHTML = '<i class="fas fa-play"></i> Essayer';
            button.addEventListener('click', () => {
                const code = block.textContent;
                this.typeCodeIntoEditor(code);
                this.openPlayground();
            });
            pre.style.position = 'relative';
            pre.appendChild(button);

            this.addVisualizeButtonIfMatched(pre, block);
        });
    }

    // Matches a rendered code block against registered lesson data (window.lessonSteps)
    // by normalized text, and adds a "Visualiser" button that mounts the lesson panel inline.
    addVisualizeButtonIfMatched(pre, block) {
        if (!window.lessonSteps || !window.LessonEngine) return;
        // Markdown code blocks keep "// explanation" comments for readers who don't click
        // Visualiser; the lesson's generated code has none, so comments are stripped before
        // comparing. Simple line-trailing strip - fine here since this snippet has no "//" in strings.
        const normalize = s => s.split('\n').map(line => line.replace(/\/\/.*$/, '').trim()).filter(Boolean).join('\n');
        const blockText = normalize(block.textContent);

        const lessonId = Object.keys(window.lessonSteps).find(id => {
            const lessonCode = window.lessonSteps[id].generate().code;
            return normalize(lessonCode) === blockText;
        });
        if (!lessonId) return;

        const button = document.createElement('button');
        button.className = 'try-button lesson-visualize-button';
        button.dataset.lessonId = lessonId; // lets openLessonById() (search results) find this button later
        button.innerHTML = '<i class="fas fa-eye"></i> Visualiser';
        button.addEventListener('click', () => {
            let panel = pre.nextElementSibling;
            if (!panel || !panel.classList.contains('lesson-panel')) {
                panel = document.createElement('div');
                panel.className = 'lesson-panel';
                pre.insertAdjacentElement('afterend', panel);
                window.LessonEngine.mount(panel, lessonId);
            }
            panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        pre.appendChild(button);
    }

    typeCodeIntoEditor(code, speed = 10) {
        const editor = document.getElementById('codeEditor');
        editor.value = '';
        let index = 0;

        const typeInterval = setInterval(() => {
            if (index < code.length) {
                editor.value += code[index];
                editor.scrollTop = editor.scrollHeight;
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, speed);
    }

    updateSectionProgress(section, percent) {
        if (this.progress[section]) {
            this.progress[section].percent = Math.max(this.progress[section].percent, percent);
            if (percent >= 100) {
                this.progress[section].completed = true;
            }
            localStorage.setItem('progress', JSON.stringify(this.progress));
            this.updateProgressDisplay();
        }
    }

    // Reaching the end of a lesson's visualization (lesson-engine.js dispatches
    // 'lesson:completed') bumps that lesson's section beyond the 50% "page opened"
    // base, proportionally to how many of that section's lessons are done.
    markLessonCompleted(lessonId) {
        const section = LESSON_TO_SECTION[lessonId];
        if (!section) return;

        if (!this.completedLessons.has(lessonId)) {
            this.completedLessons.add(lessonId);
            localStorage.setItem('completedLessons', JSON.stringify([...this.completedLessons]));
        }

        const lessonsInSection = Object.keys(LESSON_TO_SECTION).filter(id => LESSON_TO_SECTION[id] === section);
        const completedInSection = lessonsInSection.filter(id => this.completedLessons.has(id)).length;
        this.updateSectionProgress(section, 50 + window.lessonBonusPercent(completedInSection, lessonsInSection.length));
    }

    updateProgressDisplay() {
        const sections = Object.values(this.progress);
        const totalPercent = sections.reduce((sum, s) => sum + s.percent, 0) / sections.length;
        document.getElementById('progressText').textContent = `${Math.round(totalPercent)}%`;
    }

    openProgressModal() {
        const modal = document.getElementById('progressModal');
        modal.classList.add('active');

        // Calculate total progress
        const sections = Object.values(this.progress);
        const totalPercent = sections.reduce((sum, s) => sum + s.percent, 0) / sections.length;

        // Update circle
        const circle = document.getElementById('progressCircle');
        const circumference = 2 * Math.PI * 90;
        const offset = circumference - (totalPercent / 100) * circumference;
        circle.style.strokeDashoffset = offset;

        document.getElementById('progressPercent').textContent = `${Math.round(totalPercent)}%`;

        // Update details
        const details = document.getElementById('progressDetails');
        const sectionNames = {
            variables: 'Variables & Structures',
            strings: 'Strings',
            arrays: 'Arrays',
            objects: 'Objects',
            arrow: 'Arrow Functions'
        };

        details.innerHTML = Object.entries(this.progress).map(([key, value]) => {
            const statusClass = value.completed ? 'completed' : value.percent > 0 ? 'in-progress' : 'not-started';
            const statusText = value.completed ? 'Terminé' : value.percent > 0 ? 'En cours' : 'Non commencé';
            
            return `
                <div class="progress-item">
                    <span class="progress-item-title">${sectionNames[key]}</span>
                    <span class="progress-item-status ${statusClass}">${statusText} (${value.percent}%)</span>
                </div>
            `;
        }).join('');
    }
}

// ============================================
// SEARCH SYSTEM
// ============================================

class SearchSystem {
    constructor() {
        this.searchInput = document.getElementById('searchInput');
        this.searchResults = document.getElementById('searchResults');
        this.searchResultsList = document.getElementById('searchResultsList');
        this.searchNoResults = document.getElementById('searchNoResults');
        this.searchClear = document.getElementById('searchClear');
        this.searchContainer = document.getElementById('searchContainer');
        this.searchToggleMobile = document.getElementById('searchToggleMobile');
        
        this.searchIndex = this.buildSearchIndex();
        this.selectedIndex = -1;
        this.currentResults = [];
        
        this.init();
    }
    
    buildSearchIndex() {
        // Build a comprehensive search index from course content
        const index = [];
        
        // Variables section
        index.push(
            { title: 'Variables en JavaScript', section: 'variables', anchor: '', type: 'variables', keywords: ['var', 'let', 'const', 'déclaration', 'variable'], description: 'Déclaration et utilisation des variables' },
            { title: 'Types de Données', section: 'variables', anchor: 'types-de-donnees-en-javascript', type: 'variables', keywords: ['number', 'string', 'boolean', 'null', 'undefined', 'type', 'primitif'], description: 'Number, String, Boolean, Null, Undefined' },
            { title: 'var, let, const', section: 'variables', anchor: 'declaration-de-variables-var-let-const', type: 'variables', keywords: ['var', 'let', 'const', 'scope', 'hoisting', 'bloc'], description: 'Différences et quand les utiliser' },
            { title: 'Structures Conditionnelles', section: 'variables', anchor: 'structures-conditionnelles', type: 'variables', keywords: ['if', 'else', 'switch', 'condition', 'ternaire', 'opérateur'], description: 'if, else, switch, opérateur ternaire' },
            { title: 'Boucles', section: 'variables', anchor: 'boucles', type: 'variables', keywords: ['for', 'while', 'do', 'loop', 'boucle', 'itération', 'foreach'], description: 'for, while, do...while, for...of, for...in' }
        );
        
        // Strings section
        index.push(
            { title: 'Introduction aux Strings', section: 'strings', anchor: '', type: 'strings', keywords: ['string', 'chaine', 'texte', 'caractère'], description: 'Manipulation de texte en JavaScript' },
            { title: 'Propriétés des Strings', section: 'strings', anchor: 'proprietes-essentielles', type: 'strings', keywords: ['length', 'longueur', 'propriété'], description: 'length et autres propriétés' },
            { title: 'Méthodes de Recherche et d\'Index', section: 'strings', anchor: 'methodes-de-recherche-et-dindex', type: 'strings', keywords: ['indexOf', 'lastIndexOf', 'includes', 'startsWith', 'endsWith', 'recherche', 'index', 'position', 'trouvé'], description: 'indexOf, lastIndexOf, includes, startsWith, endsWith' },
            { title: 'indexOf() - Première occurrence', section: 'strings', anchor: 'indexof---premiere-occurrence', type: 'strings', keywords: ['indexOf', 'position', 'index', 'première', 'occurrence'], description: 'Trouver la première position d\'une chaîne' },
            { title: 'lastIndexOf() - Dernière occurrence', section: 'strings', anchor: 'lastindexof---derniere-occurrence', type: 'strings', keywords: ['lastIndexOf', 'dernière', 'position', 'index', 'occurrence'], description: 'Trouver la dernière position d\'une chaîne' },
            { title: 'includes() - Vérifier la présence', section: 'strings', anchor: 'includes---verifier-la-presence', type: 'strings', keywords: ['includes', 'contient', 'existe', 'présent', 'booléen'], description: 'Vérifier si une chaîne contient une sous-chaîne' },
            { title: 'startsWith() & endsWith()', section: 'strings', anchor: 'methodes-de-recherche-et-dindex', type: 'strings', keywords: ['startsWith', 'endsWith', 'commence', 'finit', 'début', 'fin'], description: 'Vérifier le début ou la fin d\'une chaîne' },
            { title: 'Méthodes de Transformation', section: 'strings', anchor: 'methodes-de-transformation', type: 'strings', keywords: ['toUpperCase', 'toLowerCase', 'substring', 'slice', 'split', 'trim', 'replace', 'transformation', 'modifier'], description: 'toUpperCase, toLowerCase, substring, slice, trim, replace' },
            { title: 'toUpperCase() & toLowerCase()', section: 'strings', anchor: 'methodes-de-transformation', type: 'strings', keywords: ['toUpperCase', 'toLowerCase', 'majuscules', 'minuscules', 'casse'], description: 'Convertir en majuscules ou minuscules' },
            { title: 'substring() & slice()', section: 'strings', anchor: 'methodes-de-transformation', type: 'strings', keywords: ['substring', 'slice', 'extraire', 'portion', 'sous-chaîne'], description: 'Extraire une portion de chaîne' },
            { title: 'split() - Division en tableau', section: 'strings', anchor: 'split---division-en-tableau', type: 'strings', keywords: ['split', 'diviser', 'séparateur', 'array', 'tableau'], description: 'Diviser une chaîne en tableau' },
            { title: 'trim() - Supprimer Espaces', section: 'strings', anchor: 'methodes-de-transformation', type: 'strings', keywords: ['trim', 'espaces', 'whitespace', 'début', 'fin'], description: 'Supprimer les espaces au début et fin' },
            { title: 'replace() & replaceAll()', section: 'strings', anchor: 'methodes-de-transformation', type: 'strings', keywords: ['replace', 'replaceAll', 'remplacer', 'substitution'], description: 'Remplacer une ou toutes les occurrences' },
            { title: 'Template Literals', section: 'strings', anchor: 'template-literals', type: 'strings', keywords: ['template', 'backtick', 'interpolation', '${', 'multiligne', 'literal'], description: 'Syntaxe moderne avec backticks `${}`' }
        );
        
        // Arrays section
        index.push(
            { title: 'Introduction aux Arrays', section: 'arrays', anchor: '', type: 'arrays', keywords: ['array', 'tableau', 'liste', 'collection'], description: 'Créer et manipuler des tableaux' },
            { title: 'Méthodes d\'Ajout d\'Éléments', section: 'arrays', anchor: 'methodes-dajout-delements', type: 'arrays', keywords: ['push', 'pop', 'shift', 'unshift', 'ajouter', 'supprimer'], description: 'push, pop, shift, unshift - Ajouter/supprimer éléments' },
            { title: 'push() - Ajouter à la fin', section: 'arrays', anchor: 'push---ajouter-a-la-fin', type: 'arrays', keywords: ['push', 'ajouter', 'fin', 'élément'], description: 'Ajouter un ou plusieurs éléments à la fin' },
            { title: 'pop() - Supprimer à la Fin', section: 'arrays', anchor: 'methodes-dajout-delements', type: 'arrays', keywords: ['pop', 'supprimer', 'fin', 'dernière'], description: 'Supprimer et retourner le dernier élément' },
            { title: 'unshift() - Ajouter au Début', section: 'arrays', anchor: 'methodes-dajout-delements', type: 'arrays', keywords: ['unshift', 'ajouter', 'début', 'premier'], description: 'Ajouter un ou plusieurs éléments au début' },
            { title: 'shift() - Supprimer au Début', section: 'arrays', anchor: 'methodes-dajout-delements', type: 'arrays', keywords: ['shift', 'supprimer', 'début', 'premier'], description: 'Supprimer et retourner le premier élément' },
            { title: 'Méthodes de Recherche', section: 'arrays', anchor: 'methodes-de-recherche', type: 'arrays', keywords: ['indexOf', 'lastIndexOf', 'includes', 'recherche', 'find', 'position'], description: 'indexOf, lastIndexOf, includes - Rechercher des éléments' },
            { title: 'indexOf() et lastIndexOf()', section: 'arrays', anchor: 'indexof-et-lastindexof', type: 'arrays', keywords: ['indexOf', 'lastIndexOf', 'position', 'index', 'occurrence'], description: 'Trouver la position d\'un élément' },
            { title: 'includes() - Vérifier la présence', section: 'arrays', anchor: 'includes---verifier-la-presence', type: 'arrays', keywords: ['includes', 'contient', 'existe', 'booléen'], description: 'Vérifier si un élément existe dans le tableau' },
            { title: 'Méthodes de Transformation', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['map', 'filter', 'reduce', 'sort', 'slice', 'splice', 'transformation'], description: 'Transformer et manipuler les tableaux' },
            { title: 'map() - Transformer', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['map', 'transformer', 'conversion', 'boucle', 'nouveau'], description: 'Créer un nouveau tableau transformé' },
            { title: 'filter() - Filtrer les éléments', section: 'arrays', anchor: 'filter---filtrer-les-elements', type: 'arrays', keywords: ['filter', 'filtrer', 'condition', 'sélectionner'], description: 'Garder les éléments selon une condition' },
            { title: 'reduce() - Réduire', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['reduce', 'accumuler', 'somme', 'total', 'réduire', 'accumulateur'], description: 'Réduire un tableau à une valeur' },
            { title: 'find() - Trouver Élément', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['find', 'trouver', 'chercher', 'élément', 'condition'], description: 'Trouver le premier élément qui passe un test' },
            { title: 'findIndex() - Index du Première', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['findIndex', 'index', 'position', 'première'], description: 'Trouver l\'index du premier élément qui passe un test' },
            { title: 'some() & every()', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['some', 'every', 'au moins', 'tous', 'condition', 'booléen'], description: 'Vérifier si certains/tous les éléments passent un test' },
            { title: 'sort() - Trier', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['sort', 'trier', 'ordre', 'croissant', 'décroissant'], description: 'Trier les éléments d\'un tableau' },
            { title: 'forEach() - Parcourir', section: 'arrays', anchor: 'methodes-de-transformation', type: 'arrays', keywords: ['forEach', 'parcourir', 'itérer', 'boucle', 'chaque'], description: 'Exécuter une action pour chaque élément' }
        );
        
        // Objects section
        index.push(
            { title: 'Introduction aux Objets', section: 'objects', anchor: '', type: 'objects', keywords: ['objet', 'object', 'propriété', 'clé', 'valeur'], description: 'Créer et manipuler des objets' },
            { title: 'Fondamentaux des Objets', section: 'objects', anchor: 'seance-1--fondamentaux-des-objets', type: 'objects', keywords: ['création', 'accès', 'notation', 'point', 'bracket'], description: 'Création, accès aux propriétés' },
            { title: 'Concepts Avancés', section: 'objects', anchor: 'seance-2--concepts-avances', type: 'objects', keywords: ['this', 'méthode', 'destructuring', 'spread', 'rest'], description: 'this, méthodes, destructuring' },
            { title: 'Le mot-clé this', section: 'objects', anchor: 'seance-2--concepts-avances', type: 'objects', keywords: ['this', 'contexte', 'binding', 'liaison'], description: 'Comprendre le contexte this' },
            { title: 'Destructuring', section: 'objects', anchor: 'seance-2--concepts-avances', type: 'objects', keywords: ['destructuring', 'déstructuration', 'extraction'], description: 'Extraire des propriétés facilement' }
        );
        
        // Arrow Functions section
        index.push(
            { title: 'Introduction Arrow Functions', section: 'arrow', anchor: '', type: 'arrow', keywords: ['arrow', 'flèche', 'fonction', '=>', 'es6', 'moderne'], description: 'Syntaxe moderne des fonctions' },
            { title: 'Définition et Syntaxe', section: 'arrow', anchor: 'definition-et-syntaxe', type: 'arrow', keywords: ['syntaxe', 'flèche', '=>', 'paramètre', 'return', 'parenthèses', 'accolades'], description: 'Comment écrire une fonction fléchée' },
            { title: 'Syntaxe de Base', section: 'arrow', anchor: 'definition-et-syntaxe', type: 'arrow', keywords: ['base', 'simple', 'paramètre', 'retour'], description: 'Les différentes syntaxes des fonctions fléchées' },
            { title: 'Avantages des Fonctions Fléchées', section: 'arrow', anchor: 'avantages-des-fonctions-flechees', type: 'arrow', keywords: ['avantages', 'concis', 'this', 'syntaxe', 'lisible'], description: 'Pourquoi utiliser les fonctions fléchées' },
            { title: 'Limitations et Précautions', section: 'arrow', anchor: 'limitations-et-precautions', type: 'arrow', keywords: ['limitations', 'précaution', 'this', 'constructor', 'prototype'], description: 'Quand ne pas utiliser les fonctions fléchées' },
            { title: 'Liaison Lexicale du this', section: 'arrow', anchor: 'liaison-lexicale-du-this', type: 'arrow', keywords: ['this', 'contexte', 'lexical', 'binding', 'objet'], description: 'Comportement spécial de this dans les fonctions fléchées' }
        );
        
        // Interactive "behind the scenes" visualizations (lesson-engine.js). Reuses
        // each lesson's own section as its `type`, so it gets the same icon/label as
        // other results from that section; `action` navigates there AND auto-opens
        // the lesson panel, instead of just scrolling to its code block.
        index.push(
            { title: '👁 Visualiser : partage de référence (tableaux)', section: 'arrays', anchor: 'push-et-le-piege-de-la-reference-partagee', type: 'arrays', keywords: ['référence', 'reference', 'partagé', 'partagée', 'partage', 'shared', 'visualiser', 'animation', 'mémoire'], description: 'Pourquoi deux variables peuvent pointer vers le même tableau', action: () => window.app.openLessonById('arrays-reference-sharing', 'arrays', 'push-et-le-piege-de-la-reference-partagee') },
            { title: '👁 Visualiser : map() étape par étape', section: 'arrays', anchor: 'que-se-passe-t-il-element-par-element', type: 'arrays', keywords: ['map', 'visualiser', 'animation', 'transformation', 'étape'], description: 'Comment map() construit un nouveau tableau, élément par élément', action: () => window.app.openLessonById('array-map', 'arrays', 'que-se-passe-t-il-element-par-element') },
            { title: '👁 Visualiser : reduce() et l\'accumulateur', section: 'arrays', anchor: 'un-seul-accumulateur-mis-a-jour-a-chaque-etape', type: 'arrays', keywords: ['reduce', 'accumulateur', 'accumulator', 'visualiser', 'animation'], description: 'Comment reduce() met à jour un seul accumulateur', action: () => window.app.openLessonById('array-reduce', 'arrays', 'un-seul-accumulateur-mis-a-jour-a-chaque-etape') },
            { title: '👁 Visualiser : immutabilité des strings', section: 'strings', anchor: 'touppercase-ne-change-jamais-l39original', type: 'strings', keywords: ['immutabilité', 'immutability', 'toUpperCase', 'visualiser', 'animation'], description: 'Pourquoi toUpperCase() ne modifie jamais la chaîne de départ', action: () => window.app.openLessonById('strings-immutability', 'strings', 'touppercase-ne-change-jamais-l39original') },
            { title: '👁 Visualiser : copie de nombre vs référence', section: 'variables', anchor: 'et-pour-un-nombre-une-toute-autre-histoire', type: 'variables', keywords: ['copie', 'copy', 'primitif', 'primitive', 'référence', 'visualiser', 'animation'], description: 'Pourquoi copier un nombre ne partage jamais sa boîte', action: () => window.app.openLessonById('variables-primitive-copy', 'variables', 'et-pour-un-nombre-une-toute-autre-histoire') },
            { title: '👁 Visualiser : closures dans les boucles (var vs let)', section: 'variables', anchor: 'pourquoi-var-donne-toujours-la-meme-valeur', type: 'variables', keywords: ['closure', 'fermeture', 'var', 'let', 'boucle', 'loop', 'visualiser', 'animation'], description: 'Pourquoi var partage une boîte et let en donne une par tour', action: () => window.app.openLessonById('closures-in-loops', 'variables', 'pourquoi-var-donne-toujours-la-meme-valeur') },
            { title: '👁 Visualiser : quand la condition d\'une boucle est vérifiée', section: 'variables', anchor: 'quand-la-condition-est-elle-vraiment-verifiee', type: 'variables', keywords: ['boucle', 'loop', 'for', 'condition', 'visualiser', 'animation', 'étape'], description: 'Chaque vérification de condition, pas à pas', action: () => window.app.openLessonById('loops-stepping', 'variables', 'quand-la-condition-est-elle-vraiment-verifiee') },
            { title: '👁 Visualiser : this dans une fonction fléchée', section: 'objects', anchor: 'le-piege-codethiscode-dans-une-fonction-flechee', type: 'objects', keywords: ['this', 'binding', 'liaison', 'fléchée', 'arrow', 'visualiser', 'animation'], description: 'Vers quoi this pointe selon comment la méthode est appelée', action: () => window.app.openLessonById('objects-this-binding', 'objects', 'le-piege-codethiscode-dans-une-fonction-flechee') },
            { title: '👁 Visualiser : copie superficielle d\'objet', section: 'objects', anchor: '25-copier-un-objet-le-piege-de-la-copie-superficielle', type: 'objects', keywords: ['shallow copy', 'copie superficielle', 'spread', 'objet imbriqué', 'visualiser', 'animation'], description: 'Pourquoi un objet imbriqué reste partagé après {...spread}', action: () => window.app.openLessonById('objects-shallow-copy', 'objects', '25-copier-un-objet-le-piege-de-la-copie-superficielle') },
            { title: '👁 Visualiser : la pile d\'appels (call stack)', section: 'arrow', anchor: 'avant-la-syntaxe-comment-un-appel-de-fonction-se-deroule-t-il', type: 'arrow', keywords: ['call stack', 'pile d\'appels', 'fonction', 'appel', 'visualiser', 'animation'], description: 'Comment les appels de fonctions s\'empilent et se dépilent (LIFO)', action: () => window.app.openLessonById('call-stack', 'arrow', 'avant-la-syntaxe-comment-un-appel-de-fonction-se-deroule-t-il') },
            { title: '👁 Visualiser : l\'event loop (setTimeout vs Promise)', section: 'arrow', anchor: 'et-le-code-asynchrone-pourquoi-settimeoutfn-0-ne-s39execute-pas-tout-de-suite', type: 'arrow', keywords: ['event loop', 'boucle d\'événements', 'setTimeout', 'promise', 'async', 'microtâche', 'visualiser', 'animation'], description: 'Pourquoi les microtâches passent toujours avant setTimeout', action: () => window.app.openLessonById('event-loop', 'arrow', 'et-le-code-asynchrone-pourquoi-settimeoutfn-0-ne-s39execute-pas-tout-de-suite') },
            { title: '👁 Visualiser : propagation des événements DOM (bubbling)', section: 'arrow', anchor: 'et-les-evenements-du-dom-pourquoi-le-clic-declenche-plusieurs-gestionnaires', type: 'arrow', keywords: ['dom', 'événement', 'event', 'bubbling', 'propagation', 'clic', 'click', 'visualiser', 'animation'], description: 'Comment un clic remonte vers chaque élément parent', action: () => window.app.openLessonById('dom-events-bubbling', 'arrow', 'et-les-evenements-du-dom-pourquoi-le-clic-declenche-plusieurs-gestionnaires') }
        );

        // Exercises
        index.push(
            { title: 'Exercices Variables', section: 'exercises-variables', anchor: '', type: 'exercises', keywords: ['exercice', 'pratique', 'variable', 'let', 'const', 'type'], description: 'Pratiquer les variables', action: () => loadExercises('variables') },
            { title: 'Exercices Strings', section: 'exercises-strings', anchor: '', type: 'exercises', keywords: ['exercice', 'pratique', 'string', 'chaine', 'méthode'], description: 'Pratiquer les strings', action: () => loadExercises('strings') },
            { title: 'Exercices Arrays', section: 'exercises-arrays', anchor: '', type: 'exercises', keywords: ['exercice', 'pratique', 'array', 'tableau', 'map', 'filter'], description: 'Pratiquer les tableaux', action: () => loadExercises('arrays') },
            { title: 'Exercices Objects', section: 'exercises-objects', anchor: '', type: 'exercises', keywords: ['exercice', 'pratique', 'objet', 'object', 'propriété'], description: 'Pratiquer les objets', action: () => loadExercises('objects') },
            { title: 'Exercices Arrow Functions', section: 'exercises-arrow', anchor: '', type: 'exercises', keywords: ['exercice', 'pratique', 'arrow', 'flèche', 'map', 'filter', 'reduce', 'méthodes'], description: 'Pratiquer map, filter, reduce', action: () => loadExercises('arrowFunctions') },
            { title: 'Exercices Avancés (1-8)', section: 'exercises-advanced', anchor: '', type: 'exercises', keywords: ['exercice', 'avancé', 'livre', 'restaurant', 'panier', 'bibliothèque'], description: 'Exercices sur les objets', action: () => loadExercises('objetsAvances') },
            { title: 'Exercices Combinés - Panier d\'Achats', section: 'exercises-combined', anchor: '', type: 'exercises', keywords: ['exercice', 'combiné', 'panier', 'achats', 'map', 'filter', 'reduce', 'projet'], description: 'Projet: gestion de panier', action: () => loadExercises('combined') },
            { title: 'Exercices Combinés - Bibliothèque', section: 'exercises-combined', anchor: '', type: 'exercises', keywords: ['exercice', 'combiné', 'bibliothèque', 'livres', 'objet', 'projet'], description: 'Projet: système de bibliothèque', action: () => loadExercises('combined') },
            { title: 'Exercices Combinés - Gestion d\'Étudiants', section: 'exercises-combined', anchor: '', type: 'exercises', keywords: ['exercice', 'combiné', 'étudiant', 'moyenne', 'email', 'projet'], description: 'Projet: plateforme d\'étudiants', action: () => loadExercises('combined') },
            { title: 'Exercices Combinés - Gestionnaire de Films', section: 'exercises-combined', anchor: '', type: 'exercises', keywords: ['exercice', 'combiné', 'film', 'évaluation', 'notes', 'projet'], description: 'Projet: système de films avec notes', action: () => loadExercises('combined') },
            { title: 'Tous les Exercices Combinés', section: 'exercises-combined', anchor: '', type: 'exercises', keywords: ['exercice', 'combiné', 'projet', 'avancé', 'panier', 'bibliothèque', 'étudiant', 'film'], description: 'Tous les projets combinés', action: () => loadExercises('combined') }
        );
        
        return index;
    }
    
    init() {
        // Input events
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        this.searchInput.addEventListener('focus', () => this.showResults());
        
        // Clear button
        this.searchClear.addEventListener('click', () => this.clearSearch());
        
        // Keyboard navigation
        this.searchInput.addEventListener('keydown', (e) => this.handleKeydown(e));
        
        // Close on click outside
        document.addEventListener('click', (e) => {
            if (!this.searchContainer.contains(e.target)) {
                this.hideResults();
            }
        });
        
        // Keyboard shortcut (Ctrl+K)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.searchInput.focus();
                if (window.innerWidth <= 1024) {
                    this.searchContainer.classList.add('mobile-active');
                }
            }
            if (e.key === 'Escape' && this.searchResults.classList.contains('active')) {
                this.hideResults();
                this.searchInput.blur();
                if (window.innerWidth <= 1024) {
                    this.searchContainer.classList.remove('mobile-active');
                }
            }
        });
        
        // Mobile toggle
        if (this.searchToggleMobile) {
            this.searchToggleMobile.addEventListener('click', () => {
                this.searchContainer.classList.add('mobile-active');
                setTimeout(() => this.searchInput.focus(), 100);
            });
        }
        
        // Close mobile on background click
        this.searchContainer.addEventListener('click', (e) => {
            if (e.target === this.searchContainer) {
                this.searchContainer.classList.remove('mobile-active');
                this.hideResults();
            }
        });
    }
    
    handleSearch(query) {
        query = query.trim().toLowerCase();
        
        // Show/hide clear button
        this.searchClear.style.display = query ? 'flex' : 'none';
        
        if (query.length < 2) {
            this.hideResults();
            return;
        }
        
        // Search in index
        const results = this.searchIndex.filter(item => {
            const searchText = `${item.title} ${item.description} ${item.keywords.join(' ')}`.toLowerCase();
            return query.split(' ').every(word => searchText.includes(word));
        });
        
        // Sort by relevance (title matches first)
        results.sort((a, b) => {
            const aTitle = a.title.toLowerCase().includes(query) ? 0 : 1;
            const bTitle = b.title.toLowerCase().includes(query) ? 0 : 1;
            return aTitle - bTitle;
        });
        
        this.currentResults = results;
        this.selectedIndex = -1;
        this.renderResults(results, query);
    }
    
    renderResults(results, query) {
        if (results.length === 0) {
            this.searchResultsList.innerHTML = '';
            this.searchNoResults.style.display = 'block';
            this.searchResults.querySelector('.search-results-header').innerHTML = '<span>Aucun résultat</span>';
        } else {
            this.searchNoResults.style.display = 'none';
            this.searchResults.querySelector('.search-results-header').innerHTML = 
                `<span>${results.length} résultat${results.length > 1 ? 's' : ''} trouvé${results.length > 1 ? 's' : ''}</span>`;
            
            this.searchResultsList.innerHTML = results.map((result, index) => `
                <div class="search-result-item" data-index="${index}">
                    <div class="search-result-icon ${result.type}">
                        <i class="fas ${this.getIcon(result.type)}"></i>
                    </div>
                    <div class="search-result-content">
                        <div class="search-result-title">
                            ${this.highlightMatch(result.title, query)}
                            <span class="search-result-section">${this.getSectionName(result.type)}</span>
                        </div>
                        <div class="search-result-description">
                            ${this.highlightMatch(result.description, query)}
                        </div>
                    </div>
                    <div class="search-result-arrow">
                        <i class="fas fa-arrow-right"></i>
                    </div>
                </div>
            `).join('');
            
            // Add click events
            this.searchResultsList.querySelectorAll('.search-result-item').forEach((item, index) => {
                item.addEventListener('click', () => this.selectResult(index));
                item.addEventListener('mouseenter', () => {
                    this.selectedIndex = index;
                    this.updateSelection();
                });
            });
        }
        
        this.showResults();
    }
    
    highlightMatch(text, query) {
        if (!query) return text;
        const words = query.split(' ').filter(w => w.length > 1);
        let result = text;
        words.forEach(word => {
            const regex = new RegExp(`(${word})`, 'gi');
            result = result.replace(regex, '<mark>$1</mark>');
        });
        return result;
    }
    
    getIcon(type) {
        const icons = {
            variables: 'fa-database',
            strings: 'fa-font',
            arrays: 'fa-list',
            objects: 'fa-cube',
            arrow: 'fa-arrow-right',
            exercises: 'fa-dumbbell'
        };
        return icons[type] || 'fa-file';
    }
    
    getSectionName(type) {
        const names = {
            variables: 'Variables',
            strings: 'Strings',
            arrays: 'Arrays',
            objects: 'Objects',
            arrow: 'Arrow Functions',
            exercises: 'Exercices'
        };
        return names[type] || type;
    }
    
    handleKeydown(e) {
        if (!this.searchResults.classList.contains('active')) return;
        
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                this.selectedIndex = Math.min(this.selectedIndex + 1, this.currentResults.length - 1);
                this.updateSelection();
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
                this.updateSelection();
                break;
            case 'Enter':
                e.preventDefault();
                if (this.selectedIndex >= 0) {
                    this.selectResult(this.selectedIndex);
                }
                break;
        }
    }
    
    updateSelection() {
        this.searchResultsList.querySelectorAll('.search-result-item').forEach((item, index) => {
            item.classList.toggle('active', index === this.selectedIndex);
            if (index === this.selectedIndex) {
                item.scrollIntoView({ block: 'nearest' });
            }
        });
    }
    
    selectResult(index) {
        const result = this.currentResults[index];
        if (!result) return;
        
        // Execute action if exists (for exercises)
        if (result.action) {
            result.action();
        } else {
            // Navigate to section
            const section = result.section.replace('exercises-', '');
            if (window.app) {
                window.app.loadSection(section, result.anchor);
            }
        }
        
        this.clearSearch();
        this.hideResults();
        
        // Close mobile search
        if (window.innerWidth <= 1024) {
            this.searchContainer.classList.remove('mobile-active');
        }
        
        // Close sidebar on mobile
        if (window.app && window.innerWidth <= 1024) {
            window.app.closeSidebar();
        }
    }
    
    showResults() {
        if (this.searchInput.value.trim().length >= 2 || this.currentResults.length > 0) {
            this.searchResults.classList.add('active');
        }
    }
    
    hideResults() {
        this.searchResults.classList.remove('active');
        this.selectedIndex = -1;
    }
    
    clearSearch() {
        this.searchInput.value = '';
        this.searchClear.style.display = 'none';
        this.currentResults = [];
        this.hideResults();
    }
}

// Load Exercises Function
function loadExercises(section) {
    const contentArea = document.getElementById('content');
    const html = window.exerciseSystem.generateExercisesPage(section);
    contentArea.innerHTML = html;
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Highlight code blocks in solutions when they're shown
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
    
    // Close mobile menu
    if (window.app) {
        window.app.closeSidebar();
    }
    
    // Scroll to top
    contentArea.scrollTop = 0;
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new JavaScriptLearningApp();
    window.searchSystem = new SearchSystem();
});

