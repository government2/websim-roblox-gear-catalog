const BASE_URL = 'https://catalog.roproxy.com/v1/search/items/details';
const THUMB_URL = 'https://thumbnails.roproxy.com/v1/assets';

export async function fetchGears(cursor = '') {
    const params = new URLSearchParams({
        Category: '11',
        Subcategory: '5',
        includeNotForSale: 'true',
        Limit: '30'
    });
    
    if (cursor) {
        params.append('cursor', cursor);
    }

    try {
        const response = await fetch(`${BASE_URL}?${params.toString()}`);
        if (!response.ok) throw new Error('Failed to fetch gears');
        const data = await response.json();
        
        // Enrich data with thumbnails
        if (data.data && data.data.length > 0) {
            const assetIds = data.data.map(item => item.id).join(',');
            const thumbRes = await fetch(`${THUMB_URL}?assetIds=${assetIds}&size=420x420&format=Png&isCircular=false`);
            if (thumbRes.ok) {
                const thumbData = await thumbRes.json();
                const thumbMap = Object.fromEntries(thumbData.data.map(t => [t.targetId, t.imageUrl]));
                data.data = data.data.map(item => ({
                    ...item,
                    thumbnail: thumbMap[item.id] || 'https://via.placeholder.com/150'
                }));
            }
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        return { data: [], nextPageCursor: null };
    }
}