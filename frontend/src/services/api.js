import axios from 'axios';

const API_URL = 'http://localhost:8085/api';
const FAKE_STORE_URL = 'https://fakestoreapi.com';
const SESSION_ID = 'user123';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const convertToRupees = (usdPrice) => {
    return (usdPrice * 83).toFixed(2);
};

export const productService = {
    // Used by admin product management (local only)
    getLocalProducts: async () => {
        const response = await api.get('/products');
        return response.data;
    },

    // Used by customer-facing pages (merged FakeStore + Local)
    getAll: async () => {
        const [fakeStoreRes, localRes] = await Promise.all([
            axios.get(`${FAKE_STORE_URL}/products`),
            api.get('/products')
        ]);
        const fakeProducts = fakeStoreRes.data.map(p => ({
            id: `fake-${p.id}`,
            name: p.title,
            description: p.description,
            price: convertToRupees(p.price),
            stockQuantity: Math.floor(Math.random() * 100) + 10,
            imageUrl: p.image,
            category: p.category,
            source: 'fakestore'
        }));
        const localProducts = localRes.data.map(p => ({
            ...p,
            id: `local-${p.id}`,
            source: 'local'
        }));
        return { data: [...fakeProducts, ...localProducts] };
    },

    // Filtered/paginated (merged)
    getFiltered: async (params) => {
        const [fakeStoreRes, localRes] = await Promise.all([
            axios.get(`${FAKE_STORE_URL}/products`),
            api.get('/products')
        ]);
        let allProducts = [
            ...fakeStoreRes.data.map(p => ({
                id: `fake-${p.id}`,
                name: p.title,
                description: p.description,
                price: convertToRupees(p.price),
                stockQuantity: Math.floor(Math.random() * 100) + 10,
                imageUrl: p.image,
                category: p.category,
                source: 'fakestore'
            })),
            ...localRes.data.map(p => ({
                ...p,
                id: `local-${p.id}`,
                source: 'local'
            }))
        ];

        // Client-side filtering
        if (params.keyword) {
            const kw = params.keyword.toLowerCase();
            allProducts = allProducts.filter(p =>
                p.name.toLowerCase().includes(kw) ||
                (p.description && p.description.toLowerCase().includes(kw))
            );
        }
        if (params.category) {
            allProducts = allProducts.filter(p => p.category === params.category);
        }

        // Sorting
        if (params.sortBy === 'price') {
            allProducts.sort((a, b) => Number(a.price) - Number(b.price));
        } else if (params.sortBy === 'name') {
            allProducts.sort((a, b) => a.name.localeCompare(b.name));
        }

        // Pagination
        const page = params.page || 0;
        const size = params.size || 12;
        const totalItems = allProducts.length;
        const totalPages = Math.ceil(totalItems / size);
        const start = page * size;
        const paginated = allProducts.slice(start, start + size);

        return {
            data: {
                products: paginated,
                totalItems,
                totalPages,
                currentPage: page,
                categories: [...new Set(allProducts.map(p => p.category))].filter(Boolean)
            }
        };
    },

    // For add-to-cart we need to use original product IDs (from local) or handle mapping.
    // Since the cart API expects a productId from local database, we'll keep the add-to-cart only working with local products.
    // We'll modify the ProductCard to pass the original local ID when possible, else ignore (fake products can't be added? or we simulate).
    getById: async (id) => {
        if (id.startsWith('fake-')) {
            // return fake product detail from FakeStore
            const fakeId = id.replace('fake-', '');
            const response = await axios.get(`${FAKE_STORE_URL}/products/${fakeId}`);
            const p = response.data;
            return {
                data: {
                    id: id,
                    name: p.title,
                    description: p.description,
                    price: convertToRupees(p.price),
                    stockQuantity: Math.floor(Math.random() * 100) + 10,
                    imageUrl: p.image,
                    category: p.category
                }
            };
        } else {
            // local product
            const localId = id.replace('local-', '');
            const response = await api.get(`/products/${localId}`);
            return { data: { ...response.data, id: id } };
        }
    }
};

export const cartService = {
    getCart: () => api.get(`/cart/${SESSION_ID}`),
    addToCart: (productId, quantity = 1) => {
        // If the productId is from FakeStore, we can't add to local cart.
        // For demo, we'll only allow adding local products (those with 'local-' prefix).
        // We'll alert the user or simply not add. But to keep it simple, we'll strip the prefix and send.
        const localId = String(productId).replace('local-', '').replace('fake-', '');
        return api.post(`/cart/${SESSION_ID}/add`, { productId: localId, quantity });
    },
    updateQuantity: (cartItemId, quantity) =>
        api.put(`/cart/${SESSION_ID}/items/${cartItemId}?quantity=${quantity}`),
    removeItem: (cartItemId) =>
        api.delete(`/cart/${SESSION_ID}/items/${cartItemId}`),
    clearCart: () => api.delete(`/cart/${SESSION_ID}/clear`),
    getTotal: () => api.get(`/cart/${SESSION_ID}/total`),
};

export const orderService = {
    placeOrder: (orderData) =>
        api.post(`/orders/${SESSION_ID}`, orderData),
    getOrder: (orderId) => api.get(`/orders/${orderId}`),
    getHistory: (email) => api.get(`/orders/history?email=${email}`),
};

export default api;