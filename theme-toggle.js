// ===== DARK THEME TOGGLE FUNCTIONALITY =====

class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.selectedColor = localStorage.getItem('selectedColor') || 'orange';
        this.init();
    }

    init() {
        this.applyTheme();
        this.bindEvents();
    }

    bindEvents() {
        // Theme toggle button
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Keyboard shortcut (Ctrl + Shift + D)
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.saveTheme();
    }

    applyTheme() {
        const body = document.body;
        
        if (this.currentTheme === 'dark') {
            body.classList.add('dark-theme');
            this.updateToggleIcon('dark');
        } else {
            body.classList.remove('dark-theme');
            this.updateToggleIcon('light');
        }
    }

    updateToggleIcon(theme) {
        const toggleIcon = document.querySelector('.theme-toggle i');
        if (toggleIcon) {
            toggleIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    saveTheme() {
        localStorage.setItem('theme', this.currentTheme);
    }

    // Method to set specific color scheme
    setColorScheme(color) {
        this.selectedColor = color;
        localStorage.setItem('selectedColor', color);
        this.applyTheme();
    }
}

// Initialize theme manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const themeManager = new ThemeManager();
    
    // Add CSS transition for smooth theme switching
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
});

// Utility function to check if dark theme is active
function isDarkTheme() {
    return document.body.classList.contains('dark-theme');
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeManager;
}
