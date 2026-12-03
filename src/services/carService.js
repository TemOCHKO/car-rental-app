const API_URL = 'http://localhost:3001';
const FALLBACK_CAR_IMAGE ='https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/600px-No_image_available.svg.png';

const pageCache = new Map();
const imageCache = new Map();

function optimizeWikiThumb(url) {
    if (!url) return FALLBACK_CAR_IMAGE;
    return url.replace(/\/640px-/, '/500px-');
}

async function resolveWikiImage(car) {
        if (car.image) 
            return car.image;
        /*
        if (imageCache.has(car.id))
            return imageCache.get(car.id);

    const baseTitle = car.wikiTitle || `${car.make}_${car.model}`.replace(/\s+/g, '_');
    const fallbackTitle = `${car.make}_${car.model.split(' ')[0]}`.replace(/\s+/g, '_');
    const candidates = baseTitle === fallbackTitle ? [baseTitle] : [baseTitle, fallbackTitle];

    for (const title of candidates) {
        try {
        const res = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
        );
        if (!res.ok) continue;

        const data = await res.json();
        const rawUrl = data.thumbnail?.source || data.originalimage?.source;

        if (rawUrl) {
            const fastUrl = optimizeWikiThumb(rawUrl);
            imageCache.set(car.id, fastUrl);

            fetch(`${API_URL}/cars/${car.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: fastUrl }),
            }).catch(() => {});

            return fastUrl;
        }
        } catch {
        
        }
    }

    imageCache.set(car.id, FALLBACK_CAR_IMAGE);
    return FALLBACK_CAR_IMAGE;
    */
}

export async function getCars({page = 1, count = 6, category = 'all', fuel = 'all', transmission = 'all', sortBy = 'default',} = {}) {
    const cacheKey = `${page}:${count}:${category}:${fuel}:${transmission}:${sortBy}`;
    if (pageCache.has(cacheKey)) {
        return pageCache.get(cacheKey);
    }

    const params = new URLSearchParams({
        _page: String(page),
        _per_page: String(count),
    });

    if (category && category !== 'all') params.set('category', category);
    if (fuel && fuel !== 'all') params.set('fuel', fuel);
    if (transmission && transmission !== 'all') params.set('transmission', transmission);

    const sortMap = {
        'price-asc': 'pricePerDay',
        'price-desc': '-pricePerDay',
        'year-asc': 'year',
        'year-desc': '-year',
        'name-asc': 'make',
        'name-desc': '-make',
    };
    if (sortMap[sortBy]) {
        params.set('_sort', sortMap[sortBy]);
    }

    const res = await fetch(`${API_URL}/cars?${params.toString()}`);
    if (!res.ok) 
        throw new Error('Failed to load cars from json-server');

    const paginated = await res.json();
    const pageCars = paginated.data || [];
    const resolvedImages = await Promise.all(pageCars.map((car) => resolveWikiImage(car)));

    const items = pageCars.map((car, index) => ({
        ...car,
        image: resolvedImages[index],
    }));

    const result = {
        items,
        totalItems: paginated.items ?? items.length,
        totalPages: paginated.pages ?? 1,
        currentPage: page,
    };

    pageCache.set(cacheKey, result);
    return result;
}

export async function getCarById(carId) {
    const [carRes, bookingsRes, reviewsRes] = await Promise.all([
        fetch(`${API_URL}/cars/${carId}`),
        fetch(`${API_URL}/bookings?carId=${encodeURIComponent(carId)}`),
        fetch(`${API_URL}/reviews?carId=${encodeURIComponent(carId)}`),
    ]);

    if (!carRes.ok) {
        throw new Error('Car isnt found');
    }

    const [car, bookings, reviews] = await Promise.all([
        carRes.json(),
        bookingsRes.ok ? bookingsRes.json() : [],
        reviewsRes.ok ? reviewsRes.json() : [],
    ]);

    const image = await resolveWikiImage(car);
    const avgRating = reviews.length
        ? Number(
            (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        )
        : null;

    return {
        ...car,
        image,
        bookings,
        reviews,
        reviewsCount: reviews.length,
        rating: avgRating,
    };
}

export async function createBooking(bookingData) {
    const res = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        ...bookingData,
        status: 'confirmed',
        }),
    });

    if (!res.ok) {
        throw new Error('Couldnt save booking');
    }

    return res.json();
}

export async function createReview(reviewData) {
    const res = await fetch(`${API_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        ...reviewData,
        createdAt: new Date().toISOString().split('T')[0],
        }),
    });

    if (!res.ok) {
        throw new Error('Couldnt save review');
    }

    return res.json();
}