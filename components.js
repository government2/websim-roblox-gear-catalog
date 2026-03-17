import { format } from 'date-fns';

export function createGearCard(gear) {
    const card = document.createElement('div');
    card.className = 'gear-card';
    card.dataset.gear = JSON.stringify(gear);

    const price = gear.price !== undefined ? gear.price : (gear.lowestPrice !== undefined ? gear.lowestPrice : 'N/A');
    const priceDisplay = price === 'N/A' ? 'Off-sale' : price;

    card.innerHTML = `
        <div class="thumb-container">
            <img src="${gear.thumbnail}" alt="${gear.name}" loading="lazy">
        </div>
        <div class="name">${gear.name}</div>
        <div class="price-row">
            ${price !== 'N/A' ? '<div class="robux-icon"></div>' : ''}
            <span>${priceDisplay}</span>
        </div>
    `;

    return card;
}

export function renderGearDetails(gear) {
    const createdDate = gear.created ? format(new Date(gear.created), 'MMM d, yyyy') : 'Unknown';
    const updatedDate = gear.updated ? format(new Date(gear.updated), 'MMM d, yyyy') : 'Unknown';
    const price = gear.price !== undefined ? gear.price : (gear.lowestPrice !== undefined ? gear.lowestPrice : 'N/A');
    const priceDisplay = price === 'N/A' ? 'Off-sale' : price;

    return `
        <div class="detail-view">
            <div class="detail-header">
                <div class="detail-thumb">
                    <img src="${gear.thumbnail}" alt="${gear.name}" style="width: 100%; border-radius: 8px;">
                </div>
                <div class="detail-info">
                    <h2>${gear.name}</h2>
                    <div class="creator-tag">By <span>${gear.creatorName}</span></div>
                    <div class="price-box">
                        <span style="font-size: 0.8rem; color: #666;">Price</span>
                        <div class="price">
                             ${price !== 'N/A' ? '<div class="robux-icon" style="width: 18px; height: 18px;"></div>' : ''}
                             ${priceDisplay}
                        </div>
                    </div>
                </div>
            </div>

            <div class="stats-grid">
                <div class="stat-item">
                    <span class="stat-label">Type</span>
                    <span class="stat-value">Gear</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Genre</span>
                    <span class="stat-value">${gear.genres?.join(', ') || 'All'}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Created</span>
                    <span class="stat-value">${createdDate}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Updated</span>
                    <span class="stat-value">${updatedDate}</span>
                </div>
            </div>

            <div class="description-section">
                <h3 style="font-size: 1rem; margin-bottom: 8px;">Description</h3>
                <div class="description-box">${gear.description || 'No description provided.'}</div>
            </div>

            <div class="footer-actions" style="margin-top: 20px;">
                <a href="https://www.roblox.com/catalog/${gear.id}" target="_blank" 
                   style="display: block; width: 100%; padding: 14px; background: #00a2ff; color: white; text-align: center; text-decoration: none; border-radius: 8px; font-weight: 700;">
                   View on Roblox
                </a>
            </div>
        </div>
    `;
}