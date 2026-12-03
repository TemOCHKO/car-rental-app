const PIXABAY_API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;

export async function getGalleryPhotos(query, count = 7) {

    const params = new URLSearchParams({
        key: PIXABAY_API_KEY, 
        q: query, 
        image_type: "photo", 
        min_width: "300", 
        per_page: count, 
    });

    const res = await fetch(
        `https://pixabay.com/api/?${params}`,
    );
    if (!res.ok) {
        throw new Error(`Pixabay HTTP ${res.status}`);
    }

    const data = await res.json();
    return (data.hits ?? [])
        .slice(0, count)
        .map((hit) => ({
            id: hit.id,
            title: hit.tags.split(",")[0].trim(),
            image: hit.webformatURL,
        }));
}