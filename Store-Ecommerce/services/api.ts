import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://192.168.29.252:5000/api"; // ← your IP

const getToken = async () => {
    return await AsyncStorage.getItem("token");
};

// ---------- FETCH WITH AUTH (like axios interceptor) ----------
const fetchWithAuth = async (url: string, options: any = {}) => {

    const token = await getToken();

    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...(options.headers || {}),
    };

    const res = await fetch(url, {
        ...options,
        headers,
    });

    return res;
};

export const fetchCategoriesAPI = async () => {
    const res = await fetch(`${BASE_URL}/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
};

export const fetchProductsAPI = async () => {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
};

export const registerAPI = async (userData: any) => {

    const res = await fetch(`${BASE_URL}/users/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
    });

    if (!res.ok) {
        throw new Error("Registration failed");
    }

    return res.json();
};

export const loginAPI = async (credentials: any) => {

    const res = await fetch(`${BASE_URL}/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
    });

    if (!res.ok) {
        throw new Error("Login failed");
    }

    return res.json();
};


export const addToCartAPI = async (productId: string, qty: number) => {

    const res = await fetchWithAuth(`${BASE_URL}/cart/add`, {
        method: "POST",
        body: JSON.stringify({
            productId,
            qty,
        }),
    });

    if (!res.ok) throw new Error("Failed to add to cart");

    return res.json();
};

export const fetchCartAPI = async () => {
    const res = await fetchWithAuth(`${BASE_URL}/cart`);

    if (!res.ok) throw new Error("Failed to fetch cart");

    return res.json();
};

export const removeFromCartAPI = async (productId: string) => {

    const res = await fetchWithAuth(`${BASE_URL}/cart/remove`, {
        method: "DELETE",
        body: JSON.stringify({
            productId,
        }),
    });

    if (!res.ok) throw new Error("Failed to remove item");

    return res.json();
};

export const createOrderAPI = async (orderData: any) => {

    const res = await fetchWithAuth(`${BASE_URL}/orders`, {
        method: "POST",
        body: JSON.stringify(orderData),
    });

    if (!res.ok) throw new Error("Order creation failed");

    return res.json();
};

export const fetchMyOrdersAPI = async () => {
    const res = await fetchWithAuth(`${BASE_URL}/orders/my-orders`);

    if (!res.ok) throw new Error("Failed to fetch orders");

    return res.json();
};

export const cancelOrderAPI = async (orderId: string) => {
    const res = await fetchWithAuth(`${BASE_URL}/orders/cancel/${orderId}`, {
        method: "PUT",
    });

    if (!res.ok) throw new Error("Failed to cancel order");

    return res.json();
};

export const createRazorpayOrderAPI = async (amount: number) => {
    const res = await fetch(`${BASE_URL}/payments/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
    });

    return res.json();
};