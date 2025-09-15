(() => {
    const beforeInit = () => {
        if (window.location.pathname === "/") {
            init();
        } else {
            console.log('Wrong Page!');
        }
    };

    const init = async () => {
        const products = await fetchProducts();
        buildHTML(products);
        buildCSS();
        setEvents(products);
    };
    
    const fetchProducts = async () => {
        let fetchedProducts = localStorage.getItem('fetchedProducts');
        try {
            const response = await fetch('https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json');
            if (response.ok){
               fetchedProducts = await response.json();
               localStorage.setItem('fetchedProducts', JSON.stringify(fetchedProducts));
               return fetchedProducts; 
            } else {
                throw new Error(`Error status Code: ${response.status}`);
            }
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    };

    const buildHTML = (products) => {
        const bannerContainer = document.createElement('div');
        bannerContainer.id = 'banner-container';
        
        const bannerTitle = document.createElement('h2');
        bannerTitle.textContent = 'Beğenebileceğinizi düşündüklerimiz';
        bannerTitle.classList.add('banner-title');
        bannerContainer.appendChild(bannerTitle);
        
        const carouselContainer = document.createElement('div');
        carouselContainer.id = 'product-carousel';
        carouselContainer.classList.add('carousel-container');

        const carouselScrollable = document.createElement('div'); 
        carouselScrollable.classList.add('carousel-scrollable');
        carouselContainer.appendChild(carouselScrollable);

        products.forEach(product => {
            const productCard = createProductCard(product);
            carouselScrollable.appendChild(productCard);
        });

        bannerContainer.appendChild(carouselContainer);
    
        const heroBanner = document.querySelector("eb-hero-banner-carousel");
        if (heroBanner) {
            heroBanner.insertAdjacentElement("afterend", bannerContainer);
        }
        return [bannerContainer];
    };

    const createProductCard = (product) => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.dataset.productId = product.id;

        let discountPercent = 0;
        if (product.original_price && product.price < product.original_price) {
            discountPercent = Math.round(((product.original_price - product.price) / product.original_price) * 100);
        }
        const starSVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="#ffa726" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
    </svg>`;

        productCard.innerHTML = `
            <div class="badges">
                ${discountPercent > 0 ? `<span class="badge best-seller">İNDİRİM</span>` : ""}
            </div>
            <button class="favorite-btn">♡</button>
            <img src="${product.img}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="brand">${product.brand}</div>
                <div class="product-title">${product.name}</div>
                <div class="rating">
                    <div class="stars">
                         ${starSVG.repeat(5)}
                    </div>
                    <span class="rating-count">(12)</span>
                </div>
                ${product.promotion ? `<div class="promotion">${product.promotion}</div>` : ""}
                <div class="pricing">
                    ${discountPercent > 0 ? `
                    <div class="original-price">
                        <span class="old-price">${product.original_price} TL</span>
                        <span class="discount">%${discountPercent}</span>
                    </div>` : ""}
                    <div class="current-price">
                        <span class="price">${product.price} TL</span>
                        <button class="add-btn">+</button>
                    </div>
                </div>
            </div>
        `;
        return productCard;
    };

    const buildCSS = () => {
        const style = document.createElement('style');
        style.textContent = `
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }

            body {
                font-family: 'Arial', sans-serif;
                background: #f8f9fa;
            }

            #banner-container {
                max-width: 1400px;
                margin: 0 auto;
                padding: 20px;
            }

            .banner-title {
                font-size: 24px;
                color: #333;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-family: Quicksand-SemiBold;
                font-weight: 700;
            }

            .carousel-container {
                position: relative;
                overflow-x: auto;
                overflow-y: hidden;
            }

            .carousel-scrollable {
                display: flex;
                gap: 20px;
            }

            .product-card {
                min-width: 280px;
                background: #fff;
                border-radius: 12px;
                padding: 15px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                position: relative;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
                flex: 0 0 auto;
            }

            .product-card:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 16px rgba(0,0,0,0.15);
            }

            .badges {
                position: absolute;
                top: 15px;
                left: 15px;
                display: flex;
                flex-direction: column;
                gap: 5px;
            }

            .badge {
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 10px;
                font-weight: bold;
                color: white;
                text-transform: uppercase;
            }

            .badge.best-seller {
                background: #00bcd4;
            }

            .favorite-btn {
                position: absolute;
                top: 12px;
                right: 12px;
                background: transparent;
                border: none;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                font-size: 24px;
                color: #333;
                transition: color 0.2s ease;
            }

            .favorite-btn:hover {
                color: #ff9800;
            }

            .favorite-btn.active {
                color: #e91e63;
            }

            .product-image {
                width: 100%;
                height: 200px;
                object-fit: contain;
                margin: 20px 0;
                border-radius: 8px;
            }

            .product-info {
                margin-top: 15px;
            }

            .brand {
                font-weight: 600;
                color: #333;
                font-size: 14px;
            }

            .product-title {
                color: #666;
                font-size: 13px;
                margin-top: 2px;
                line-height: 1.3;
                height: 34px;
                overflow: hidden;
            }

            .rating {
                display: flex;
                align-items: center;
                gap: 5px;
                margin: 10px 0;
            }

            .stars {
                display: flex;
                gap: 2px;
            }

            .star {
                color: #ffa726;
                font-size: 12px;
            }

            .rating-count {
                color: #999;
                font-size: 11px;
            }

            .promotion {
                background: #fff3e0;
                padding: 6px 8px;
                border-radius: 6px;
                font-size: 11px;
                color: #f57c00;
                margin: 10px 0;
                text-align: center;
            }

            .pricing {
                margin-top: 15px;
            }

            .original-price {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 5px;
            }

            .old-price {
                color: #999;
                text-decoration: line-through;
                font-size: 12px;
            }

            .discount {
                background: #4caf50;
                color: white;
                padding: 2px 6px;
                border-radius: 4px;
                font-size: 10px;
                font-weight: bold;
            }

            .current-price {
                display: flex;
                align-items: center;
                justify-content: space-between;
            }

            .price {
                font-size: 18px;
                font-weight: 600;
                color: #333;
            }

            .add-btn {
                background: #fff;
                border: 1px solid #e4e4e4ff;
                border-radius: 25px;
                width: 36px;
                height: 36px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                color: #0091d5;
                font-size: 20px;
                transition: background 0.2s ease, color 0.2s ease;
            }

            .add-btn:hover {
                background: #0091d5;
                color: #fff;
            }

        `;
        document.head.appendChild(style);
    };

    const setEvents = (products) => {
        document.querySelectorAll('.product-card').forEach(card => {
            const productId = parseInt(card.dataset.productId);
            const heartIcon = card.querySelector('.favorite-btn');
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            
            if (favorites.includes(productId)) {
                heartIcon.classList.add('active');
                heartIcon.textContent = '♥';
            }

            heartIcon.addEventListener('click', (event) => {
                event.stopPropagation();
                toggleFavorite(productId, heartIcon);
            });

            card.addEventListener('click', () => {
                const product = products.find(p => p.id === productId);
                window.open(product.url, '_blank');
            });
        });
    };

    const toggleFavorite = (productId, heartIcon) => {
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        if (favorites.includes(productId)) {
            favorites = favorites.filter(id => id !== productId);
            heartIcon.classList.remove('filled'); 
        } else {
            favorites.push(productId);
            heartIcon.classList.add('filled');
        }
        localStorage.setItem('favorites', JSON.stringify(favorites));
    };

    beforeInit();
})();
