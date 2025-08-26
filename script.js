class ResponsiveTester {
    constructor() {
        this.urlInput = document.getElementById('urlInput');
        this.testBtn = document.getElementById('testBtn');
        this.mobileFrame = document.getElementById('mobileFrame');
        this.mobileLandscapeFrame = document.getElementById('mobileLandscapeFrame');
        this.tabletFrame = document.getElementById('tabletFrame');
        this.tabletLandscapeFrame = document.getElementById('tabletLandscapeFrame');
        this.laptopFrame = document.getElementById('laptopFrame');
        
        this.init();
    }
    
    init() {
        this.testBtn.addEventListener('click', () => this.testWebsite());
        this.urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.testWebsite();
        });
        
        // Load default example
        this.loadDefaultSite();
    }
    
    loadDefaultSite() {
        const defaultUrl = 'https://example.com';
        this.urlInput.value = defaultUrl;
        this.loadSiteInFrames(defaultUrl);
    }
    
    testWebsite() {
        const url = this.urlInput.value.trim();
        
        if (!url) {
            this.showError('Please enter a website URL');
            return;
        }
        
        const validUrl = this.validateAndFormatUrl(url);
        if (!validUrl) {
            this.showError('Please enter a valid URL');
            return;
        }
        
        this.loadSiteInFrames(validUrl);
    }
    
    validateAndFormatUrl(url) {
        try {
            // Add protocol if missing
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                url = 'https://' + url;
            }
            
            const urlObj = new URL(url);
            return urlObj.href;
        } catch {
            return null;
        }
    }
    
    loadSiteInFrames(url) {
        this.showLoading();
        
        // Set iframe sources
        this.mobileFrame.src = url;
        this.mobileLandscapeFrame.src = url;
        this.tabletFrame.src = url;
        this.tabletLandscapeFrame.src = url;
        this.laptopFrame.src = url;
        
        // Handle load events
        let loadedCount = 0;
        const frames = [this.mobileFrame, this.mobileLandscapeFrame, this.tabletFrame, this.tabletLandscapeFrame, this.laptopFrame];
        
        frames.forEach(frame => {
            frame.onload = () => {
                loadedCount++;
                if (loadedCount === frames.length) {
                    this.hideLoading();
                }
            };
            
            frame.onerror = () => {
                this.showError('Failed to load website. Check if the URL is correct and accessible.');
            };
        });
        
        // Timeout fallback
        setTimeout(() => {
            this.hideLoading();
        }, 10000);
    }
    
    showLoading() {
        this.testBtn.textContent = 'Loading...';
        this.testBtn.disabled = true;
    }
    
    hideLoading() {
        this.testBtn.textContent = 'Test Website';
        this.testBtn.disabled = false;
    }
    
    showError(message) {
        this.hideLoading();
        
        // Remove existing error
        const existingError = document.querySelector('.error-message');
        if (existingError) existingError.remove();
        
        // Create error element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            background: #ff4757;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
        `;
        
        document.querySelector('.url-input-section').appendChild(errorDiv);
        
        // Auto remove after 5 seconds
        setTimeout(() => errorDiv.remove(), 5000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ResponsiveTester();
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to device containers
    const deviceContainers = document.querySelectorAll('.device-container');
    
    deviceContainers.forEach(container => {
        container.addEventListener('mouseenter', () => {
            container.style.transform = 'translateY(-5px)';
            container.style.transition = 'transform 0.3s ease';
        });
        
        container.addEventListener('mouseleave', () => {
            container.style.transform = 'translateY(0)';
        });
    });
});