/* ---------------- TYPES ---------------- */

export type Category = {
    id: number;
    name: string;
    image: string;
};

export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

export type CategoryKey =
    | "Grocery & Kitchen"
    | "Snacks & Drinks"
    | "Daily Essentials";

export type ProductsByCategory = Record<CategoryKey, Product[]>;

/* ---------------- DATA ---------------- */

export const categories: Category[] = [
    {
        id: 1,
        name: "Grocery & Kitchen",
        image:
            "https://media.istockphoto.com/id/499805776/photo/shopping-bag-with-groceries-on-kitchen-countertop.jpg?s=612x612&w=0&k=20&c=Jzx_WZNue1E93DB-jxzx3e2Y7wPAZO5mLgrOvkkttBI=",
    },
    {
        id: 2,
        name: "Snacks & Drinks",
        image:
            "https://www.kindpng.com/picc/m/41-411184_snacks-and-drinks-png-transparent-png.png",
    },
    {
        id: 3,
        name: "Daily Essentials",
        image:
            "https://www.shutterstock.com/image-photo/bright-playful-scene-opened-blue-600nw-2642043075.jpg",
    },
    {
        id: 4,
        name: "Personal Care",
        image:
            "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd",
    },
];

export const productsByCategory: ProductsByCategory = {
    "Grocery & Kitchen": [
        {
            id: 1,
            name: "Basmati Rice",
            price: 620,
            image:
                "https://img.freepik.com/free-photo/top-view-raw-rice-inside-plate-dark-desk_179666-27235.jpg",
        },
        {
            id: 2,
            name: "Cooking Oil",
            price: 180,
            image:
                "https://shop.tirupatioils.com/wp-content/uploads/2025/12/vegetable-cooking-oil.png",
        },
        {
            id: 3,
            name: "Flour",
            price: 300,
            image:
                "https://cdn.britannica.com/68/246668-050-0BBB436B/burlap-sack-of-flour-with-wheat.jpg",
        },
    ],

    "Snacks & Drinks": [
        {
            id: 4,
            name: "Potato Chips",
            price: 50,
            image:
                "https://www.shutterstock.com/image-photo/crispy-potato-chips-golden-crunchy-260nw-2592397643.jpg",
        },
        {
            id: 5,
            name: "Soft Drink",
            price: 40,
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg17QOt-YlNG3dbzpDElDHMAzEfJJNJfFZmw&s",
        },
    ],

    "Daily Essentials": [
        {
            id: 6,
            name: "Bath Soap",
            price: 60,
            image:
                "https://img500.exportersindia.com/product_images/bc-500/dir_138/4125539/bath-soaps-1489051331-2749546.jpeg",
        },
        {
            id: 7,
            name: "Toothpaste",
            price: 110,
            image:
                "https://media-cldnry.s-nbcnews.com/image/upload/t_nbcnews-fp-1024-512,f_auto,q_auto:best/newscms/2023_12/3599096/230320-toothpaste-kb-2x1.jpg",
        },
    ],
};
