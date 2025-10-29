// Product Data
const productData = {
    laptops: [
        {
            id: 1,
            name: "MacBook Pro 14\"",
            price: 1999,
            image: "images/laptops/macbook14.jpg",
            specs: {
                processor: "Apple M1 Pro",
                ram: "16GB",
                storage: "512GB SSD",
                display: "14.2\" Liquid Retina XDR",
                battery: "17 hours",
                weight: "1.6 kg"
            },
            rating: 4.8,
            performance: 95,
            value: 80,
            features: 90
        },
        {
            id: 2,
            name: "Dell XPS 13",
            price: 1299,
            image: "images/laptops/dell.jpg",
            specs: {
                processor: "Intel Core i7",
                ram: "16GB",
                storage: "512GB SSD",
                display: "13.4\" FHD+",
                battery: "14 hours",
                weight: "1.3 kg"
            },
            rating: 4.5,
            performance: 85,
            value: 90,
            features: 80
        },
        {
            id: 3,
            name: "Lenovo ThinkPad X1",
            price: 1499,
            image: "images/laptops/lenovo.jpg",
            specs: {
                processor: "Intel Core i7",
                ram: "16GB",
                storage: "1TB SSD",
                display: "14\" WQUXGA",
                battery: "15 hours",
                weight: "1.5 kg"
            },
            rating: 4.6,
            performance: 88,
            value: 85,
            features: 85
        },
        {
            id: 4,
            name: "HP Spectre x360",
            price: 1399,
            image: "images/laptops/hp.jpg",
            specs: {
                processor: "Intel Core i7",
                ram: "16GB",
                storage: "512GB SSD",
                display: "13.5\" OLED",
                battery: "12 hours",
                weight: "1.4 kg"
            },
            rating: 4.4,
            performance: 82,
            value: 88,
            features: 87
        }
    ],
    phones: [
        {
            id: 1,
            name: "iPhone 14 Pro",
            price: 999,
            image: "images/phones/iphone14.jpeg",
            specs: {
                processor: "A16 Bionic",
                ram: "6GB",
                storage: "128GB",
                display: "6.1\" Super Retina XDR",
                battery: "23 hours",
                camera: "48MP Main"
            },
            rating: 4.8,
            performance: 92,
            value: 85,
            features: 90
        },
        {
            id: 2,
            name: "Samsung Galaxy S23",
            price: 849,
            image: "images/phones/samsunggalaxys23.jpg",
            specs: {
                processor: "Snapdragon 8 Gen 2",
                ram: "8GB",
                storage: "256GB",
                display: "6.1\" Dynamic AMOLED",
                battery: "22 hours",
                camera: "50MP Main"
            },
            rating: 4.6,
            performance: 90,
            value: 88,
            features: 88
        },
        {
            id: 3,
            name: "Google Pixel 7",
            price: 599,
            image: "images/phones/googlepixel7.jpg",
            specs: {
                processor: "Google Tensor G2",
                ram: "8GB",
                storage: "128GB",
                display: "6.3\" OLED",
                battery: "24 hours",
                camera: "50MP Main"
            },
            rating: 4.4,
            performance: 85,
            value: 95,
            features: 82
        },
        {
            id: 4,
            name: "OnePlus 11",
            price: 699,
            image: "images/phones/oneplus11.jpg",
            specs: {
                processor: "Snapdragon 8 Gen 2",
                ram: "16GB",
                storage: "256GB",
                display: "6.7\" Fluid AMOLED",
                battery: "20 hours",
                camera: "50MP Main"
            },
            rating: 4.5,
            performance: 88,
            value: 92,
            features: 85
        }
    ],
    headphones: [
        {
            id: 1,
            name: "Sony WH-1000XM5",
            price: 399,
            image: "images/headphones/sony.jpg",
            specs: {
                type: "Over-ear",
                noiseCancel: "Industry-leading",
                battery: "30 hours",
                weight: "250g",
                connectivity: "Bluetooth 5.2",
                features: "Touch Controls"
            },
            rating: 4.8,
            performance: 95,
            value: 85,
            features: 90
        },
        {
            id: 2,
            name: "Bose QuietComfort 45",
            price: 329,
            image: "images/headphones/bose.jpg",
            specs: {
                type: "Over-ear",
                noiseCancel: "Excellent",
                battery: "24 hours",
                weight: "240g",
                connectivity: "Bluetooth 5.1",
                features: "Google Assistant"
            },
            rating: 4.6,
            performance: 90,
            value: 88,
            features: 85
        },
        {
            id: 3,
            name: "Apple AirPods Max",
            price: 549,
            image: "images/headphones/airpods-max.jpeg",
            specs: {
                type: "Over-ear",
                noiseCancel: "Excellent",
                battery: "20 hours",
                weight: "385g",
                connectivity: "Bluetooth 5.0",
                features: "Spatial Audio"
            },
            rating: 4.5,
            performance: 88,
            value: 75,
            features: 92
        },
        {
            id: 4,
            name: "Sennheiser HD 450BT",
            price: 179,
            image: "images/headphones/sennheiser.jpg",
            specs: {
                type: "Over-ear",
                noiseCancel: "Good",
                battery: "30 hours",
                weight: "238g",
                connectivity: "Bluetooth 5.0",
                features: "Voice Assistant"
            },
            rating: 4.3,
            performance: 82,
            value: 95,
            features: 78
        }
    ],
    tablets: [
        {
            id: 1,
            name: "iPad Pro 12.9\"",
            price: 1099,
            image: "images/tablets/ipadpro.png",
            specs: {
                processor: "Apple M2",
                ram: "8GB",
                storage: "128GB",
                display: "12.9\" Liquid Retina XDR",
                battery: "10 hours",
                features: "Face ID, Apple Pencil"
            },
            rating: 4.8,
            performance: 95,
            value: 80,
            features: 92
        },
        {
            id: 2,
            name: "Samsung Galaxy Tab S8",
            price: 699,
            image: "images/tablets/samsunggalaxytabs8.jpg",
            specs: {
                processor: "Snapdragon 8 Gen 1",
                ram: "8GB",
                storage: "128GB",
                display: "11\" LTPS TFT",
                battery: "12 hours",
                features: "S Pen Included"
            },
            rating: 4.5,
            performance: 88,
            value: 90,
            features: 85
        },
        {
            id: 3,
            name: "Microsoft Surface Pro 9",
            price: 999,
            image: "images/surface-pro-9.jpg",
            specs: {
                processor: "Intel Core i5",
                ram: "8GB",
                storage: "256GB SSD",
                display: "13\" PixelSense",
                battery: "15.5 hours",
                features: "Kickstand, Surface Pen"
            },
            rating: 4.4,
            performance: 85,
            value: 82,
            features: 88
        },
        {
            id: 4,
            name: "Lenovo Tab P12 Pro",
            price: 599,
            image: "images/tablets/lenovotab.jpg",
            specs: {
                processor: "Snapdragon 870",
                ram: "6GB",
                storage: "128GB",
                display: "12.6\" OLED",
                battery: "10 hours",
                features: "Precision Pen 3"
            },
            rating: 4.2,
            performance: 80,
            value: 92,
            features: 78
        }
    ]
};

// App State
let currentState = {
    category: null,
    selectedProducts: [],
    step: 'step1'
};

let charts = [];

// Initialize App
function init() {
    setupEventListeners();
    animateOnScroll();
    console.log('🚀 TechCompare initialized successfully!');
}

// Event Listeners
function setupEventListeners() {
    // Category selection
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.category;
            currentState.category = category;
            loadProducts(category);
            showStep('step2');
        });
    });

    // Navigation
    document.getElementById('prev-category').addEventListener('click', () => {
        currentState.selectedProducts = [];
        showStep('step1');
        updateSelectedCount();
    });

    document.getElementById('new-comparison').addEventListener('click', resetApp);

    // Compare button
    document.getElementById('compare-btn').addEventListener('click', showResults);

    // Export button
    document.getElementById('export-btn').addEventListener('click', exportResults);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && currentState.step === 'step3') {
            resetApp();
        }
    });
}

// Load Products with actual images
function loadProducts(category) {
    const products = productData[category];
    const container = document.getElementById('products-container');
    
    container.innerHTML = products.map((product, index) => `
        <div class="product-card" data-id="${product.id}" style="animation-delay: ${index * 0.1}s">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                     loading="lazy">
                <div class="product-icon" style="display: none;">
                    <i class="fas fa-${getCategoryIcon(category)}"></i>
                </div>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <div class="price">$${product.price.toLocaleString()}</div>
                <div class="specs">
                    ${Object.values(product.specs).slice(0, 2).join(' • ')}
                </div>
                <div class="rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    <span>${product.rating}/5</span>
                </div>
                <div class="selection-indicator">
                    <i class="fas fa-plus-circle"></i> Select to compare
                </div>
            </div>
        </div>
    `).join('');

    // Add click events to product cards
    setTimeout(() => {
        container.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', () => toggleProduct(card, products));
        });
    }, 100);

    updateSelectedCount();
}

// Toggle Product Selection
function toggleProduct(card, products) {
    const productId = parseInt(card.dataset.id);
    const product = products.find(p => p.id === productId);
    const index = currentState.selectedProducts.findIndex(p => p.id === productId);

    if (index > -1) {
        // Deselect
        currentState.selectedProducts.splice(index, 1);
        card.classList.remove('selected');
        card.querySelector('.selection-indicator').innerHTML = '<i class="fas fa-plus-circle"></i> Select to compare';
    } else {
        // Select
        if (currentState.selectedProducts.length < 4) {
            currentState.selectedProducts.push(product);
            card.classList.add('selected');
            card.querySelector('.selection-indicator').innerHTML = '<i class="fas fa-check-circle"></i> Selected';
            
            // Add confetti effect
            createConfetti(card);
        } else {
            showNotification('Maximum 4 products can be selected', 'info');
        }
    }

    updateSelectedCount();
}

// Update Selected Count
function updateSelectedCount() {
    const count = currentState.selectedProducts.length;
    const selectedCount = document.getElementById('selected-count');
    const compareBtn = document.getElementById('compare-btn');
    const progressDots = document.querySelectorAll('.progress-dots .dot');

    selectedCount.textContent = `${count} selected`;
    compareBtn.disabled = count < 2;
    compareBtn.innerHTML = count >= 2 ? 
        `<i class="fas fa-chart-bar"></i> Compare ${count} Products` : 
        `<i class="fas fa-chart-bar"></i> Select at least 2 Products`;

    // Update progress dots
    progressDots.forEach((dot, index) => {
        dot.classList.toggle('active', index < count);
    });
}

// Show Step with transition
function showStep(step) {
    const currentStep = document.querySelector('.step.active');
    if (currentStep) {
        currentStep.classList.remove('active');
    }
    
    setTimeout(() => {
        document.getElementById(step).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    
    currentState.step = step;
}

// Show Results
function showResults() {
    if (currentState.selectedProducts.length < 2) return;

    destroyCharts();
    generateRecommendations();
    generateComparisonTable();
    
    setTimeout(() => {
        generateCharts();
    }, 300);
    
    showStep('step3');
}

// Generate Recommendations
function generateRecommendations() {
    const products = currentState.selectedProducts;
    const container = document.getElementById('recommendations');

    // Calculate scores
    products.forEach(product => {
        product.overallScore = (product.performance * 0.4) + (product.value * 0.3) + (product.features * 0.3);
        product.valueScore = (product.value * 0.6) + (product.performance * 0.2) + (product.features * 0.2);
    });

    const bestOverall = products.reduce((a, b) => a.overallScore > b.overallScore ? a : b);
    const bestValue = products.reduce((a, b) => a.valueScore > b.valueScore ? a : b);
    const bestPerformance = products.reduce((a, b) => a.performance > b.performance ? a : b);

    container.innerHTML = `
        <div class="recommendation-card best-overall" style="animation-delay: 0s">
            <h4><i class="fas fa-crown"></i> Best Overall</h4>
            <p><strong>${bestOverall.name}</strong></p>
            <p style="color: var(--gray); margin-top: 0.5rem;">The best balanced product across all categories</p>
            <div class="recommendation-badge badge-overall">
                Score: ${Math.round(bestOverall.overallScore)}/100
            </div>
        </div>
        <div class="recommendation-card best-value" style="animation-delay: 0.1s">
            <h4><i class="fas fa-dollar-sign"></i> Best Value</h4>
            <p><strong>${bestValue.name}</strong></p>
            <p style="color: var(--gray); margin-top: 0.5rem;">Best combination of price and performance</p>
            <div class="recommendation-badge badge-value">
                Value: ${Math.round(bestValue.valueScore)}/100
            </div>
        </div>
        <div class="recommendation-card best-performance" style="animation-delay: 0.2s">
            <h4><i class="fas fa-rocket"></i> Best Performance</h4>
            <p><strong>${bestPerformance.name}</strong></p>
            <p style="color: var(--gray); margin-top: 0.5rem;">Highest performing product</p>
            <div class="recommendation-badge badge-performance">
                Performance: ${bestPerformance.performance}/100
            </div>
        </div>
    `;
}

// Generate Comparison Table
function generateComparisonTable() {
    const products = currentState.selectedProducts;
    const container = document.getElementById('comparison-table');
    const specs = Object.keys(products[0].specs);

    let html = `
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Specification</th>
                    ${products.map(p => `<th>${p.name}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Price</strong></td>
                    ${products.map(p => {
                        const minPrice = Math.min(...products.map(prod => prod.price));
                        const isBest = p.price === minPrice;
                        return `<td class="${isBest ? 'best-spec' : ''}">$${p.price.toLocaleString()}</td>`;
                    }).join('')}
                </tr>
                <tr>
                    <td><strong>Rating</strong></td>
                    ${products.map(p => {
                        const maxRating = Math.max(...products.map(prod => prod.rating));
                        const isBest = p.rating === maxRating;
                        return `<td class="${isBest ? 'best-spec' : ''}">${p.rating}/5 ${'★'.repeat(Math.floor(p.rating))}</td>`;
                    }).join('')}
                </tr>
    `;

    specs.forEach(spec => {
        html += `
            <tr>
                <td><strong>${spec.charAt(0).toUpperCase() + spec.slice(1).replace(/([A-Z])/g, ' $1')}</strong></td>
                ${products.map(p => `<td>${p.specs[spec]}</td>`).join('')}
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    container.innerHTML = html;
}

// Generate Charts
function generateCharts() {
    const products = currentState.selectedProducts;
    const names = products.map(p => p.name);
    
    const colors = [
        { border: '#1e40af', bg: 'rgba(30, 64, 175, 0.2)' },
        { border: '#06b6d4', bg: 'rgba(6, 182, 212, 0.2)' },
        { border: '#a78bfa', bg: 'rgba(167, 139, 250, 0.2)' },
        { border: '#f59e0b', bg: 'rgba(245, 158, 11, 0.2)' }
    ];

    // Performance Radar Chart
    const perfCtx = document.getElementById('performance-chart');
    if (perfCtx) {
        charts.push(new Chart(perfCtx.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['Performance', 'Value', 'Features'],
                datasets: products.map((product, i) => ({
                    label: product.name,
                    data: [product.performance, product.value, product.features],
                    borderColor: colors[i].border,
                    backgroundColor: colors[i].bg,
                    borderWidth: 2,
                    pointBackgroundColor: colors[i].border
                }))
            },
            options: {
                responsive: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        }));
    }

    // Value Bar Chart
    const valueCtx = document.getElementById('value-chart');
    if (valueCtx) {
        charts.push(new Chart(valueCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: names,
                datasets: [
                    {
                        label: 'Performance',
                        data: products.map(p => p.performance),
                        backgroundColor: '#1e40af'
                    },
                    {
                        label: 'Value',
                        data: products.map(p => p.value),
                        backgroundColor: '#06b6d4'
                    },
                    {
                        label: 'Features',
                        data: products.map(p => p.features),
                        backgroundColor: '#a78bfa'
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        }));
    }
}

// Destroy Charts
function destroyCharts() {
    charts.forEach(chart => chart.destroy());
    charts = [];
}

// Reset App
function resetApp() {
    currentState = {
        category: null,
        selectedProducts: [],
        step: 'step1'
    };
    destroyCharts();
    showStep('step1');
    updateSelectedCount();
}

// Export Results
function exportResults() {
    showNotification('Export feature coming soon!', 'info');
}

// Helper Functions
function getCategoryIcon(category) {
    const icons = {
        laptops: 'laptop',
        phones: 'mobile-alt',
        headphones: 'headphones',
        tablets: 'tablet-alt'
    };
    return icons[category] || 'box';
}

// Confetti Effect
function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const confettiCount = 12;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 8px;
            height: 8px;
            background: ${['#1e40af', '#06b6d4', '#a78bfa', '#f59e0b'][Math.floor(Math.random() * 4)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.8s ease-out;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            const angle = (Math.random() * 360) * Math.PI / 180;
            const velocity = 80 + Math.random() * 80;
            const x = Math.cos(angle) * velocity;
            const y = Math.sin(angle) * velocity - 40;
            
            confetti.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 360}deg)`;
            confetti.style.opacity = '0';
        }, 10);
        
        setTimeout(() => confetti.remove(), 800);
    }
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #06b6d4, #0891b2)'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Animate on Scroll
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    setTimeout(() => {
        document.querySelectorAll('.product-card, .recommendation-card, .comparison-section, .charts-section').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    }, 100);
}

// Add missing CSS for image fallback
const style = document.createElement('style');
style.textContent = `
    .product-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
    }
    
    .product-icon i {
        font-size: 4rem;
        color: #1e40af;
        opacity: 0.7;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(style);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);