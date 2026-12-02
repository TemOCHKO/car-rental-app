const NHTSA = "https://vpic.nhtsa.dot.gov/api/vehicles";
const WIKI = "https://en.wikipedia.org/w/api.php";

const MAKES = [
  "Toyota", "Honda", "Ford", "Volkswagen", "Hyundai", "Kia", "Nissan",
  "Mazda", "Skoda", "Renault", "Peugeot", "Opel", "Chevrolet", "Subaru",
  "Volvo", "Mitsubishi", "Suzuki", "Citroen", "Seat", "BMW", "Audi", "Mercedes-Benz",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Description must look like a car, otherwise we reject the article (buildings, people, etc.)
const CAR_RE = /\b(car|suv|crossover|sedan|saloon|hatchback|pickup|truck|minivan|mpv|wagon|estate|coupe|convertible|roadster|automobile|vehicle)s?\b/i;

const TYPE_RULES = [
  ["SUV", /suv|crossover|sport utility/i],
  ["Pickup", /pickup|truck/i],
  ["Minivan", /minivan|mpv|people carrier/i],
  ["Wagon", /wagon|estate/i],
  ["Hatchback", /hatchback/i],
  ["Convertible", /convertible|roadster/i],
  ["Coupe", /coupe|coupé/i],
  ["Sedan", /sedan|saloon/i],
];
const detectType = (desc) => TYPE_RULES.find(([, re]) => re.test(desc))?.[0] ?? "Car";

// ---------- NHTSA ----------
async function getModels(make, year) {
  const res = await fetch(
    `${NHTSA}/GetModelsForMakeYear/make/${encodeURIComponent(make)}/modelyear/${year}?format=json`
  );
  if (!res.ok) throw new Error(`NHTSA HTTP ${res.status}`);
  return (await res.json()).Results.map((r) => r.Model_Name);
}

// ---------- Wikipedia (validated) ----------
async function findWikiCar(make, model) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    generator: "search",
    gsrsearch: `${make} ${model} car`,
    gsrlimit: "3",
    prop: "pageimages|description",
    piprop: "thumbnail",
    pithumbsize: "400",
  });

  try {
    const res = await fetch(`${WIKI}?${params}`);
    const data = await res.json();
    const pages = Object.values(data.query?.pages ?? {}).sort((a, b) => a.index - b.index);

    const makeKey = norm(make);
    const modelKey = norm(model.split(" ")[0]);

    const page = pages.find((p) => {
      const title = norm(p.title);
      return (
        p.thumbnail?.source &&
        p.description && CAR_RE.test(p.description) &&
        title.includes(makeKey) &&
        title.includes(modelKey)
      );
    });
    if (!page) return null;

    return { image: page.thumbnail.source, type: detectType(page.description) };
  } catch {
    return null;
  }
}

// ---------- Cache ----------
const CACHE_KEY = "carPool_v1";
const loadPool = () => {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY)) ?? {}; } catch { return {}; }
};
const savePool = (pool) => {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(pool)); } catch {}
};

// One round: everything runs in parallel
async function fetchBatch(pool, size = 20) {
  const makes = shuffle(MAKES).slice(0, 8);
  const lists = await Promise.all(
    makes.map(async (make) => {
      const year = 2015 + Math.floor(Math.random() * 10);
      try {
        return (await getModels(make, year)).map((model) => ({ make, model, year }));
      } catch {
        return [];
      }
    })
  );

  const candidates = shuffle(lists.flat())
    .filter((c) => !pool[`${c.make} ${c.model}`])
    .slice(0, size);

  const results = await Promise.all(
    candidates.map(async (c) => {
      const info = await findWikiCar(c.make, c.model);
      return info ? { name: `${c.make} ${c.model}`, year: c.year, ...info } : null;
    })
  );

  for (const car of results.filter(Boolean)) pool[car.name] = car;
}

export async function getRandomCars(count = 6, type = null) {
  const pool = loadPool();
  const matching = () => Object.values(pool).filter((c) => !type || c.type === type);

  let rounds = 0;
  while (matching().length < count && rounds++ < 4) {
    await fetchBatch(pool);
    savePool(pool);
  }

  return shuffle(matching())
    .slice(0, count)
    .map((c) => ({ ...c, pricePerDay: 30 + Math.floor(Math.random() * 70) })); // mock price
}

const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const GOOGLE_CX = import.meta.env.VITE_GOOGLE_CX;

export async function getGoogleImages(query, count = 7) {
  const params = new URLSearchParams({
    key: GOOGLE_API_KEY,
    cx: GOOGLE_CX,
    q: query,
    searchType: "image",
    num: Math.min(count, 7),
    imgType: "photo",
  });

  const res = await fetch(`https://www.googleapis.com/customsearch/v1?${params}`);
  if (!res.ok) {
     throw new Error(`Google Search HTTP ${res.status}`);
  }

  const data = await res.json();
  
  return (data.items ?? []).map((item, idx) => ({
    id: `${query}-${idx}`,
    title: item.title,
    image: item.link,
    thumbnail: item.image?.thumbnailLink,
  }));
}