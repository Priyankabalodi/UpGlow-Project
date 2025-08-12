/*Alert System for Cart/Wishlist Actions*/

class AlertSystem {
    constructor() {
        this.container = null;
        this.init();
    }

    init() {
        this.createContainer();
        this.bindEvents();
    }

    createContainer() {
      
        if (!document.getElementById('alert-container')) {
            const container = document.createElement('div');
            container.id = 'alert-container';
            container.className = 'alert-container';
            document.body.appendChild(container);
            this.container = container;
        }
    }

    bindEvents() {
        document.addEventListener('click', (e) => {
            const target = e.target;
            if (target.matches('.add-to-cart-btn, .add-to-cart-mini, .mini-add-btn') || 
                target.closest('.add-to-cart-btn, .add-to-cart-mini, .mini-add-btn')) {
                this.showAlert('Product added to cart!', 'success');
            }
        if (target.matches('.wishlist-btn, .mini-wishlist-btn') || 
                target.closest('.wishlist-btn, .mini-wishlist-btn')) {
                this.showAlert('Product added to wishlist!', 'info');
            }
            if (target.matches('.fa-shopping-cart, .fa-heart') || 
                target.closest('.fa-shopping-cart, .fa-heart')) {
                const icon = target.closest('.fa-shopping-cart, .fa-heart');
                if (icon) {
                    const type = icon.classList.contains('fa-shopping-cart') ? 'cart' : 'wishlist';
                    this.showAlert(`${type === 'cart' ? 'Cart' : 'Wishlist'} opened!`, 'info');
                }
            }
        });
    }

    showAlert(message, type = 'info') {
        const alert = this.createAlert(message, type);
        this.container.appendChild(alert);
        setTimeout(() => {
            alert.classList.add('show');
        }, 10);
        setTimeout(() => {
            this.removeAlert(alert);
        }, 3000);
    }

    createAlert(message, type) {
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
    
        const isDark = document.body.classList.contains('dark-theme');
        const themeClass = isDark ? 'dark' : 'light';
        
        alert.innerHTML = `
            <div class="alert-content ${themeClass}">
                <i class="alert-icon ${this.getIcon(type)}"></i>
                <span class="alert-message">${message}</span>
                <button class="alert-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        return alert;
    }

    getIcon(type) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            info: 'fas fa-info-circle',
            warning: 'fas fa-exclamation-triangle'
        };
        return icons[type] || icons.info;
    }

    removeAlert(alert) {
        alert.classList.remove('show');
        setTimeout(() => {
            if (alert.parentNode) {
                alert.parentNode.removeChild(alert);
            }
        }, 300);
    }
}

// Initialize alert system
document.addEventListener('DOMContentLoaded', () => {
    window.alertSystem = new AlertSystem();
});

// Export for use in other modules
window.AlertSystem = AlertSystem;
