// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-icon');
const body = document.body;

// Check for saved theme preference or default to light theme
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
themeToggle.className = currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    themeToggle.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    
    // Save the current theme to localStorage
    localStorage.setItem('theme', newTheme);
});

// Product Image Gallery
const mainImage = document.getElementById('main-img');
const thumbnails = document.querySelectorAll('.thumbnail');

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        // Remove active class from all thumbnails
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        
        // Add active class to clicked thumbnail
        thumbnail.classList.add('active');
        
        // Update main image source
        mainImage.src = thumbnail.src;
    });
});

// Variant Selector
const optionButtons = document.querySelectorAll('.option-btn');

optionButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons in the same group
        const group = button.parentElement;
        const buttonsInGroup = group.querySelectorAll('.option-btn');
        buttonsInGroup.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
    });
});

// Quantity Selector
const qtyValue = document.getElementById('qty-value');
const decreaseBtn = document.getElementById('decrease');
const increaseBtn = document.getElementById('increase');

decreaseBtn.addEventListener('click', () => {
    let currentValue = parseInt(qtyValue.textContent);
    if (currentValue > 1) {
        qtyValue.textContent = currentValue - 1;
    }
});

increaseBtn.addEventListener('click', () => {
    let currentValue = parseInt(qtyValue.textContent);
    qtyValue.textContent = currentValue + 1;
});

// Add to Cart Button
const addToCartBtn = document.querySelector('.add-to-cart-btn');
const toast = document.getElementById('toast');

// Initialize Stripe
const stripe = Stripe('pk_test_51Hh1HlF2H1HlF2H1HlF2H1HlF2H1HlF2H1'); // Replace with your Stripe publishable key

addToCartBtn.addEventListener('click', () => {
    // Show custom notification
    showNotification('Product added to cart successfully!', 'success');
    
    // Show toast notification (keeping existing toast for compatibility)
    toast.classList.add('show');
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
    
    // Here you would typically send the product data to a cart system
    console.log('Product added to cart');
    
    // For Stripe integration, you would redirect to checkout
    // stripe.redirectToCheckout({
    //     lineItems: [{price: 'price_123', quantity: 1}],
    //     mode: 'payment',
    //     successUrl: 'https://your-website.com/success',
    //     cancelUrl: 'https://your-website.com/cancel',
    // });
});

// Wishlist Toggle
const wishlistBtn = document.querySelector('.wishlist-btn');
let isWishlisted = false;

wishlistBtn.addEventListener('click', () => {
    isWishlisted = !isWishlisted;
    const heartIcon = wishlistBtn.querySelector('i');
    
    if (isWishlisted) {
        heartIcon.className = 'fas fa-heart';
        wishlistBtn.style.color = '#e74c3c';
        console.log('Product added to wishlist');
    } else {
        heartIcon.className = 'far fa-heart';
        wishlistBtn.style.color = '#6aaf6a';
        console.log('Product removed from wishlist');
    }
});

// Product Description Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding pane
        const tabId = button.getAttribute('data-tab');
        const activePane = document.getElementById(tabId);
        if (activePane) {
            activePane.classList.add('active');
        }
    });
});

// Review Form
const reviewForm = document.getElementById('review-form');
const stars = document.querySelectorAll('.rating-input .stars i');

let selectedRating = 0;

stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        selectedRating = index + 1;
        
        // Update star icons
        stars.forEach((s, i) => {
            if (i < selectedRating) {
                s.className = 'fas fa-star';
            } else {
                s.className = 'far fa-star';
            }
        });
    });
});

reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (selectedRating === 0) {
        showNotification('Please select a rating', 'warning');
        return;
    }
    
    // Here you would typically send the review data to a server
    console.log('Review submitted');
    showNotification('Thank you for your review!', 'success');
    
    // Reset form
    reviewForm.reset();
    stars.forEach(star => {
        star.className = 'far fa-star';
    });
    selectedRating = 0;
});

// Skincare Quiz Navigation
const quizSteps = document.querySelectorAll('.quiz-step');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
let currentStep = 0;

// Initialize quiz
function showStep(stepIndex) {
    quizSteps.forEach((step, index) => {
        if (index === stepIndex) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Update button states
    prevBtn.disabled = stepIndex === 0;
    nextBtn.textContent = stepIndex === quizSteps.length - 1 ? 'Submit' : 'Next';
}

// Show first step
showStep(currentStep);

// Next button functionality
nextBtn.addEventListener('click', () => {
    if (currentStep < quizSteps.length - 1) {
        currentStep++;
        showStep(currentStep);
    } else {
        // Submit quiz (in a real app, you would collect answers and send to server)
        showNotification('Quiz submitted! Based on your answers, we recommend our Glow Hydrating Serum.', 'success');
        // Reset quiz
        currentStep = 0;
        showStep(currentStep);
    }
});

// Previous button functionality
prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
    }
});

// Quiz option selection
const quizOptions = document.querySelectorAll('.quiz-option');

quizOptions.forEach(option => {
    option.addEventListener('click', () => {
        // Remove selected class from all options in the same step
        const step = option.closest('.quiz-step');
        const optionsInStep = step.querySelectorAll('.quiz-option');
        optionsInStep.forEach(opt => opt.classList.remove('selected'));
        
        // Add selected class to clicked option
        option.classList.add('selected');
    });
});

// Initialize with first step
showStep(0);

// Secondary Navbar Navigation with smooth scroll and active link highlight
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.secondary-nav .nav-menu li a');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Only prevent default for internal page links (starting with #)
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }

        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        link.classList.add('active');
      }
      // Allow default behavior for external page links (like about.html, contact.html)
    });
  });

  // Highlight nav link on scroll (only for internal sections)
  const internalLinks = Array.from(navLinks).filter(link => 
    link.getAttribute('href').startsWith('#')
  );
  
  if (internalLinks.length > 0) {
    window.addEventListener('scroll', () => {
      let current = '';
      internalLinks.forEach(link => {
        const section = document.querySelector(link.getAttribute('href'));
        if (section && window.scrollY >= section.offsetTop - 60) {
          current = link.getAttribute('href');
        }
      });

      internalLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === current) {
          link.classList.add('active');
        }
      });
    });
  }
});
