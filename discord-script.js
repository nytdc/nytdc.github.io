// Discord invite functionality with enhanced interactions
document.addEventListener('DOMContentLoaded', function() {
    const inviteButton = document.getElementById('inviteButton');
    const progressIndicator = document.getElementById('progressIndicator');
    const buttonText = document.getElementById('buttonText');
    const confettiContainer = document.getElementById('confetti-container');
    
    // Button click handler
    inviteButton.addEventListener('click', function() {
        // Show progress indicator
        progressIndicator.classList.add('active');
        
        // Update button text
        buttonText.textContent = 'Opening... ✨';
        
        // Create confetti effect
        createConfetti();
        
        // Discord invite link
        const discordInviteLink = 'https://discord.gg/nFYW88FCms';
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            // Open Discord invite in a new tab
            window.open(discordInviteLink, '_blank');
            
            // Reset after delay
            setTimeout(() => {
                progressIndicator.classList.remove('active');
                buttonText.textContent = "Let's Go! 🎉";
            }, 2000);
        }, 500);
    });
    
    // Confetti creation function
    function createConfetti() {
        const colors = ['#f5b577', '#f9d889', '#fcf6aa', '#e5485b', '#f09173', '#ec6a6a'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            confettiContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }
    }
    
    // Tooltip functionality
    const tooltip = document.getElementById('tooltip');
    const featureCards = document.querySelectorAll('[data-tooltip]');
    
    featureCards.forEach(card => {
        // Mouse events
        card.addEventListener('mouseenter', function(e) {
            showTooltip(e, this);
        });
        
        card.addEventListener('mousemove', function(e) {
            updateTooltipPosition(e);
        });
        
        card.addEventListener('mouseleave', function() {
            hideTooltip();
        });
        
        // Keyboard events for accessibility
        card.addEventListener('focus', function(e) {
            showTooltip(e, this);
        });
        
        card.addEventListener('blur', function() {
            hideTooltip();
        });
    });
    
    function showTooltip(e, element) {
        const tooltipText = element.getAttribute('data-tooltip');
        tooltip.textContent = tooltipText;
        tooltip.classList.add('active');
        updateTooltipPosition(e);
    }
    
    function updateTooltipPosition(e) {
        const tooltipWidth = tooltip.offsetWidth;
        const tooltipHeight = tooltip.offsetHeight;
        
        let left = e.pageX - (tooltipWidth / 2);
        let top = e.pageY - tooltipHeight - 15;
        
        // Keep tooltip within viewport
        if (left < 10) left = 10;
        if (left + tooltipWidth > window.innerWidth - 10) {
            left = window.innerWidth - tooltipWidth - 10;
        }
        
        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
    }
    
    function hideTooltip() {
        tooltip.classList.remove('active');
    }
    
    // Add interactive hover effects to rule items
    const ruleItems = document.querySelectorAll('.rule-item');
    ruleItems.forEach((item, index) => {
        item.style.animationDelay = (index * 0.1) + 's';
    });
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add entrance animations to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe feature cards and rules
    document.querySelectorAll('.feature-card, .rules-section, .contact-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add keyboard navigation helpers
    document.addEventListener('keydown', function(e) {
        // Press 'Escape' to close any open tooltips
        if (e.key === 'Escape') {
            hideTooltip();
        }
        
        // Press 'Enter' or 'Space' on focused feature cards to show tooltip
        if ((e.key === 'Enter' || e.key === ' ') && document.activeElement.hasAttribute('data-tooltip')) {
            e.preventDefault();
            const rect = document.activeElement.getBoundingClientRect();
            showTooltip({
                pageX: rect.left + rect.width / 2,
                pageY: rect.top
            }, document.activeElement);
        }
    });
    
    // Add fun random facts that rotate
    // const funFacts = [
    //     "Tamil is over 2,000 years old! 📜",
    //     "We celebrate all Tamil festivals together! 🎊"
    // ];
    
    let currentFactIndex = 0;
    
    // Rotate fun facts in the subtitle every 5 seconds
    const originalSubtitle = document.querySelector('.subtitle').textContent;
    
    setInterval(() => {
        const subtitle = document.querySelector('.subtitle');
        if (Math.random() > 0.7) { // 30% chance to show a fun fact
            subtitle.style.transition = 'opacity 0.3s ease';
            subtitle.style.opacity = '0';
            
            setTimeout(() => {
                subtitle.textContent = funFacts[currentFactIndex];
                subtitle.style.opacity = '1';
                currentFactIndex = (currentFactIndex + 1) % funFacts.length;
                
                // Revert back to original after 3 seconds
                setTimeout(() => {
                    subtitle.style.opacity = '0';
                    setTimeout(() => {
                        subtitle.textContent = originalSubtitle;
                        subtitle.style.opacity = '1';
                    }, 300);
                }, 3000);
            }, 300);
        }
    }, 10000);
    
    // Add button ripple effect
    inviteButton.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});
