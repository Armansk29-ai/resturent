/* =========================================================
   JANATA RESTAURANT
   MENU SYSTEM
========================================================= */


/* =========================================================
   1. MENU DATA
========================================================= */

const menuData = [

    // =====================================================
    // MUTTON
    // =====================================================

    { id: 1, name: "Mutton Curry", category: "mutton", price: null, type: "nonveg" },
    { id: 2, name: "Mutton Masala", category: "mutton", price: null, type: "nonveg" },
    { id: 3, name: "Mutton Curry (Half)", category: "mutton", price: null, type: "nonveg" },
    { id: 4, name: "Mutton Rogan Josh", category: "mutton", price: null, type: "nonveg" },
    { id: 5, name: "Mutton Masala (Half)", category: "mutton", price: null, type: "nonveg" },
    { id: 6, name: "Mutton Do Pyaza", category: "mutton", price: null, type: "nonveg" },
    { id: 7, name: "Mutton Handi", category: "mutton", price: null, type: "nonveg" },
    { id: 8, name: "Mutton Do Pyaza (Half)", category: "mutton", price: null, type: "nonveg" },
    { id: 9, name: "Mutton Rogan Josh (Half)", category: "mutton", price: null, type: "nonveg" },
    { id: 10, name: "Mutton Kosha", category: "mutton", price: null, type: "nonveg" },
    { id: 11, name: "Mutton Handi (Half)", category: "mutton", price: null, type: "nonveg" },
    { id: 12, name: "Mutton Ra Ra", category: "mutton", price: null, type: "nonveg" },


    // =====================================================
    // NON VEG SOUP
    // =====================================================

    {
        id: 13,
        name: "Chicken Sweet Corn Soup",
        category: "soup",
        price: 100,
        type: "nonveg"
    },

    {
        id: 14,
        name: "Chicken Manchow Soup",
        category: "soup",
        price: 120,
        type: "nonveg"
    },

    {
        id: 15,
        name: "Chicken Hot & Sour Soup",
        category: "soup",
        price: 100,
        type: "nonveg"
    },

    {
        id: 16,
        name: "Chicken Thai Soup",
        category: "soup",
        price: 120,
        type: "nonveg"
    },


    // =====================================================
    // VEG SNACKS
    // =====================================================

    { id: 17, name: "Veg Pakora", category: "veg", price: null, type: "veg" },

    {
        id: 18,
        name: "French Fry",
        category: "veg",
        price: null,
        type: "veg"
    },

    {
        id: 19,
        name: "Onion Pakora",
        category: "veg",
        price: 110,
        type: "veg"
    },

    {
        id: 20,
        name: "Mix Pakora",
        category: "veg",
        price: null,
        type: "veg"
    },

    {
        id: 21,
        name: "Paneer Pakora",
        category: "veg",
        price: null,
        type: "veg"
    },

    {
        id: 22,
        name: "Paneer Pakora (Half)",
        category: "veg",
        price: 80,
        type: "veg"
    },

    {
        id: 23,
        name: "Paneer Chilli",
        category: "chinese",
        price: null,
        type: "veg"
    },

    {
        id: 24,
        name: "Paneer Chilli (Half)",
        category: "chinese",
        price: null,
        type: "veg"
    },

    {
        id: 25,
        name: "Mushroom Chilli",
        category: "chinese",
        price: null,
        type: "veg"
    },

    {
        id: 26,
        name: "Baby Corn Chilli",
        category: "chinese",
        price: null,
        type: "veg"
    },


    // =====================================================
    // FISH
    // =====================================================

    { id: 27, name: "Fish Curry", category: "fish", price: null, type: "nonveg" },
    { id: 28, name: "Fish Masala", category: "fish", price: null, type: "nonveg" },
    { id: 29, name: "Fish Posto", category: "fish", price: null, type: "nonveg" },
    { id: 30, name: "Fish Kaliya", category: "fish", price: null, type: "nonveg" },
    { id: 31, name: "Fish Do Pyaza", category: "fish", price: null, type: "nonveg" },
    { id: 32, name: "Fish Do Pyaza (Half)", category: "fish", price: null, type: "nonveg" },

    {
        id: 33,
        name: "Golda Chingri Curry",
        category: "fish",
        price: null,
        type: "nonveg"
    },

    {
        id: 34,
        name: "Golda Chingri Malai Curry",
        category: "fish",
        price: null,
        type: "nonveg"
    },

    {
        id: 35,
        name: "Golda Chingri Curry (Half)",
        category: "fish",
        price: null,
        type: "nonveg"
    },

    {
        id: 36,
        name: "Pomfret Masala",
        category: "fish",
        price: null,
        type: "nonveg"
    },


    // =====================================================
    // EGG
    // =====================================================

    {
        id: 37,
        name: "Egg Omelette Double",
        category: "egg",
        price: 40,
        type: "nonveg"
    },

    {
        id: 38,
        name: "Egg Poach Double",
        category: "egg",
        price: 30,
        type: "nonveg"
    },

    {
        id: 39,
        name: "Egg Curry",
        category: "egg",
        price: null,
        type: "nonveg"
    },

    {
        id: 40,
        name: "Egg Masala",
        category: "egg",
        price: null,
        type: "nonveg"
    },

    {
        id: 41,
        name: "Egg Bhurji Double",
        category: "egg",
        price: 50,
        type: "nonveg"
    },


    // =====================================================
    // BHETKI / FISH SNACKS
    // =====================================================

    { id: 42, name: "Fish Finger", category: "fish", price: null, type: "nonveg" },
    { id: 43, name: "Fish Chilli", category: "fish", price: null, type: "nonveg" },
    { id: 44, name: "Fish Chilli (Half)", category: "fish", price: null, type: "nonveg" },
    { id: 45, name: "Fish Schezwan", category: "fish", price: null, type: "nonveg" },
    { id: 46, name: "Fish Schezwan (Half)", category: "fish", price: null, type: "nonveg" },
    { id: 47, name: "Fish Kali Mirchi", category: "fish", price: null, type: "nonveg" },
    { id: 48, name: "Fish Kali Mirchi (Half)", category: "fish", price: null, type: "nonveg" },
    { id: 49, name: "Fish 65", category: "fish", price: null, type: "nonveg" },

    {
        id: 50,
        name: "Fish Fry",
        category: "fish",
        price: 100,
        type: "nonveg",
        badge: "Popular"
    },

    {
        id: 51,
        name: "Fish Kabiraji",
        category: "fish",
        price: 150,
        type: "nonveg",
        badge: "Popular"
    },


    // =====================================================
    // VEG SOUP
    // =====================================================

    {
        id: 52,
        name: "Veg Sweet Corn Soup",
        category: "soup",
        price: 80,
        type: "veg"
    },

    {
        id: 53,
        name: "Veg Manchow Soup",
        category: "soup",
        price: 90,
        type: "veg"
    },

    {
        id: 54,
        name: "Veg Hot & Sour Soup",
        category: "soup",
        price: 80,
        type: "veg"
    },

    {
        id: 55,
        name: "Tomato Soup",
        category: "soup",
        price: 70,
        type: "veg"
    },


    // =====================================================
    // VEG ROLL
    // =====================================================

    {
        id: 56,
        name: "Veg Roll",
        category: "roll",
        price: 30,
        type: "veg"
    },

    {
        id: 57,
        name: "Paneer Roll",
        category: "roll",
        price: 70,
        type: "veg"
    },

    {
        id: 58,
        name: "Cheese Roll",
        category: "roll",
        price: 80,
        type: "veg"
    },


    // =====================================================
    // MOMO
    // =====================================================

    {
        id: 59,
        name: "Chicken Steam Momo",
        category: "chinese",
        price: null,
        type: "nonveg"
    },

    {
        id: 60,
        name: "Chicken Fried Momo",
        category: "chinese",
        price: null,
        type: "nonveg"
    },

    {
        id: 61,
        name: "Chicken Gravy Momo",
        category: "chinese",
        price: null,
        type: "nonveg"
    },


    // =====================================================
    // VEG TANDOORI
    // =====================================================

    {
        id: 62,
        name: "Mushroom Tikka Kabab",
        category: "tandoori",
        price: 250,
        type: "veg"
    },

    {
        id: 63,
        name: "Mushroom Banjara Kabab",
        category: "tandoori",
        price: 260,
        type: "veg"
    },

    {
        id: 64,
        name: "Mushroom Malai Kabab Tikka",
        category: "tandoori",
        price: 300,
        type: "veg"
    },

    {
        id: 65,
        name: "Mushroom Angara Kabab",
        category: "tandoori",
        price: 230,
        type: "veg"
    },

    {
        id: 66,
        name: "Janata Special Veg Platter",
        category: "tandoori",
        price: 350,
        type: "veg",
        badge: "Special"
    },

    {
        id: 67,
        name: "Paneer Tikka",
        category: "tandoori",
        price: null,
        type: "veg"
    },

    {
        id: 68,
        name: "Malai Paneer Kabab",
        category: "tandoori",
        price: 250,
        type: "veg"
    },

    {
        id: 69,
        name: "Veg Hara Bhara Kabab",
        category: "tandoori",
        price: 240,
        type: "veg"
    },

    {
        id: 70,
        name: "Paneer Banjara Kabab",
        category: "tandoori",
        price: 250,
        type: "veg"
    },

    {
        id: 71,
        name: "Paneer Malai Tikka Kabab",
        category: "tandoori",
        price: null,
        type: "veg"
    },

    {
        id: 72,
        name: "Paneer Punjabi Kabab",
        category: "tandoori",
        price: 240,
        type: "veg"
    },

    {
        id: 73,
        name: "Paneer Pudina Tikka",
        category: "tandoori",
        price: 240,
        type: "veg"
    },


    // =====================================================
    // NON VEG TANDOORI
    // =====================================================

    { id: 74, name: "Chicken Tikka", category: "tandoori", price: null, type: "nonveg" },
    { id: 75, name: "Malai Tikka", category: "tandoori", price: null, type: "nonveg" },
    { id: 76, name: "Reshmi Kabab Tikka", category: "tandoori", price: null, type: "nonveg" },
    { id: 77, name: "Patiyali Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 78, name: "Banjara Tikka Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 79, name: "Chicken Angara Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 80, name: "Chicken Badami Tikka Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 81, name: "Chicken Kalimirch Tikka Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 82, name: "Chicken Achari Tikka Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 83, name: "Chicken Hariyali Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 84, name: "Chicken Seekh Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 85, name: "Chicken Gulabi Tikka Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 86, name: "Mutton Seekh Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 87, name: "Mutton Multani Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 88, name: "Mutton Gulabi Seekh Kabab", category: "tandoori", price: null, type: "nonveg" },
    { id: 89, name: "Chicken Chauk Kabab", category: "tandoori", price: null, type: "nonveg" },

    {
        id: 90,
        name: "Chicken Tandoori Kabab",
        category: "tandoori",
        price: 450,
        type: "nonveg",
        badge: "Popular"
    },

    {
        id: 91,
        name: "Chicken Tandoori Kabab (Half)",
        category: "tandoori",
        price: 250,
        type: "nonveg"
    },

    {
        id: 92,
        name: "Chicken Afghani Kabab (Half)",
        category: "tandoori",
        price: 30,
        type: "nonveg"
    },

    {
        id: 93,
        name: "Chicken Tangdi Kabab Leg Piece",
        category: "tandoori",
        price: 40,
        type: "nonveg"
    },

    {
        id: 94,
        name: "Chicken Lajawab Kabab",
        category: "tandoori",
        price: 50,
        type: "nonveg"
    },


    // =====================================================
    // NON VEG ROLL
    // =====================================================

    {
        id: 95,
        name: "Egg Roll",
        category: "roll",
        price: 40,
        type: "nonveg"
    },

    {
        id: 96,
        name: "Egg Chicken Roll",
        category: "roll",
        price: 70,
        type: "nonveg"
    },

    {
        id: 97,
        name: "Chicken Roll",
        category: "roll",
        price: 60,
        type: "nonveg"
    },

    {
        id: 98,
        name: "Mix Roll",
        category: "roll",
        price: 140,
        type: "nonveg"
    },

    {
        id: 99,
        name: "Chicken Spring Roll",
        category: "roll",
        price: 80,
        type: "nonveg"
    },


    // =====================================================
    // MUGHLAI
    // =====================================================

    {
        id: 100,
        name: "Egg Mughlai",
        category: "egg",
        price: 70,
        type: "nonveg"
    },

    {
        id: 101,
        name: "Egg Chicken Mughlai",
        category: "chicken",
        price: 100,
        type: "nonveg"
    },

    {
        id: 102,
        name: "Janata Special Mughlai",
        category: "chicken",
        price: 120,
        type: "nonveg",
        badge: "Special"
    },


    // =====================================================
    // INDIAN BREAD
    // =====================================================

    {
        id: 103,
        name: "Butter Naan",
        category: "bread",
        price: 40,
        type: "veg"
    },

    {
        id: 104,
        name: "Baby Naan",
        category: "bread",
        price: 25,
        type: "veg"
    },

    {
        id: 105,
        name: "Family Naan",
        category: "bread",
        price: 80,
        type: "veg"
    },

    {
        id: 106,
        name: "Lachha Naan",
        category: "bread",
        price: 40,
        type: "veg"
    },

    {
        id: 107,
        name: "Kashmiri Naan",
        category: "bread",
        price: 100,
        type: "veg"
    },

    {
        id: 108,
        name: "Masala Kulcha",
        category: "bread",
        price: 80,
        type: "veg"
    },

    {
        id: 109,
        name: "Janata Special Kulcha",
        category: "bread",
        price: 100,
        type: "veg"
    },


    // =====================================================
    // RICE
    // =====================================================

    {
        id: 110,
        name: "Veg Fried Rice",
        category: "rice",
        price: 110,
        type: "veg"
    },

    {
        id: 111,
        name: "Veg Fried Rice (Half)",
        category: "rice",
        price: 80,
        type: "veg"
    },

    {
        id: 112,
        name: "Veg Pulao",
        category: "rice",
        price: 130,
        type: "veg"
    },

    {
        id: 113,
        name: "Veg Biryani",
        category: "biryani",
        price: 140,
        type: "veg"
    },

    {
        id: 114,
        name: "Jeera Rice",
        category: "rice",
        price: 90,
        type: "veg"
    },

    {
        id: 115,
        name: "Schezwan Rice",
        category: "rice",
        price: 130,
        type: "veg"
    },


    // =====================================================
    // INDIAN CHICKEN
    // =====================================================

    { id: 116, name: "Chicken Curry", category: "chicken", price: null, type: "nonveg" },
    { id: 117, name: "Chicken Curry (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 118, name: "Chicken Masala", category: "chicken", price: null, type: "nonveg" },
    { id: 119, name: "Chicken Masala (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 120, name: "Chicken Handi", category: "chicken", price: null, type: "nonveg" },
    { id: 121, name: "Chicken Handi (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 122, name: "Chicken Kadai", category: "chicken", price: null, type: "nonveg" },
    { id: 123, name: "Chicken Kadai (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 124, name: "Chicken Kosha", category: "chicken", price: null, type: "nonveg" },
    { id: 125, name: "Chicken Kosha (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 126, name: "Chicken Chaap", category: "chicken", price: null, type: "nonveg" },
    { id: 127, name: "Chicken Chaap (Half)", category: "chicken", price: null, type: "nonveg" },

    {
        id: 128,
        name: "Chicken Angara Sizzler",
        category: "chicken",
        price: 400,
        type: "nonveg"
    },

    { id: 129, name: "Chicken Tikka Masala", category: "chicken", price: null, type: "nonveg" },
    { id: 130, name: "Chicken Reshmi Butter Masala", category: "chicken", price: null, type: "nonveg" },
    { id: 131, name: "Chicken Maharaja", category: "chicken", price: null, type: "nonveg" },
    { id: 132, name: "Chicken Keema Masala", category: "chicken", price: null, type: "nonveg" },
    { id: 133, name: "Chicken Kolhapuri", category: "chicken", price: null, type: "nonveg" },
    { id: 134, name: "Chicken Lababdar", category: "chicken", price: null, type: "nonveg" },
    { id: 135, name: "Chicken Do Pyaza", category: "chicken", price: null, type: "nonveg" },
    { id: 136, name: "Chicken Do Pyaza (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 137, name: "Chicken Bharta", category: "chicken", price: null, type: "nonveg" },
    { id: 138, name: "Chicken Bharta (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 139, name: "Tandoori Chicken Butter Masala (Full)", category: "chicken", price: null, type: "nonveg" },
    { id: 140, name: "Tandoori Chicken Butter Masala (Half)", category: "chicken", price: null, type: "nonveg" },
    { id: 141, name: "Chicken Butter Masala", category: "chicken", price: null, type: "nonveg" },
    { id: 142, name: "Chicken Butter Masala (Half)", category: "chicken", price: null, type: "nonveg" },


    // =====================================================
    // DAL
    // =====================================================

    {
        id: 143,
        name: "Dal Fry",
        category: "veg",
        price: 80,
        type: "veg"
    },

    {
        id: 144,
        name: "Dal Butter Fry",
        category: "veg",
        price: 100,
        type: "veg"
    },

    {
        id: 145,
        name: "Plain Dal",
        category: "veg",
        price: 50,
        type: "veg"
    },

    {
        id: 146,
        name: "Dal Tadka",
        category: "veg",
        price: 100,
        type: "veg"
    },

    {
        id: 147,
        name: "Black Dal Tadka",
        category: "veg",
        price: 60,
        type: "veg"
    },

    {
        id: 148,
        name: "Black Dal Tadka Butter",
        category: "veg",
        price: 80,
        type: "veg"
    },

    {
        id: 149,
        name: "Dal Makhani",
        category: "veg",
        price: 150,
        type: "veg"
    },


    // =====================================================
    // TANDOORI BREAD
    // =====================================================

    {
        id: 150,
        name: "Plain Tandoori Roti",
        category: "bread",
        price: 20,
        type: "veg"
    },

    {
        id: 151,
        name: "Butter Roti",
        category: "bread",
        price: 25,
        type: "veg"
    },

    {
        id: 152,
        name: "Rumali Roti",
        category: "bread",
        price: 20,
        type: "veg"
    },

    {
        id: 153,
        name: "Plain Naan",
        category: "bread",
        price: 35,
        type: "veg"
    },


    // =====================================================
    // DOSA
    // =====================================================

    {
        id: 154,
        name: "Masala Dosa",
        category: "veg",
        price: 80,
        type: "veg"
    },

    {
        id: 155,
        name: "Cheese Dosa",
        category: "veg",
        price: 100,
        type: "veg"
    },

    {
        id: 156,
        name: "Paneer Dosa",
        category: "veg",
        price: 120,
        type: "veg"
    },

    {
        id: 157,
        name: "Idli",
        category: "veg",
        price: 80,
        type: "veg"
    },


    // =====================================================
    // PIZZA
    // =====================================================

    {
        id: 158,
        name: "Cheese Pizza",
        category: "pizza",
        price: 130,
        type: "veg"
    },

    {
        id: 159,
        name: "Tomato Pizza",
        category: "pizza",
        price: 130,
        type: "veg"
    },

    {
        id: 160,
        name: "Veg Lover Pizza",
        category: "pizza",
        price: 170,
        type: "veg"
    },

    {
        id: 161,
        name: "Paneer Tikka Pizza",
        category: "pizza",
        price: 200,
        type: "veg"
    },

    {
        id: 162,
        name: "Mushroom Pizza",
        category: "pizza",
        price: 130,
        type: "veg"
    },

    {
        id: 163,
        name: "Chicken Peri Peri Pizza",
        category: "pizza",
        price: 200,
        type: "nonveg"
    },

    {
        id: 164,
        name: "Chicken Mexican Pizza",
        category: "pizza",
        price: 200,
        type: "nonveg"
    },

    {
        id: 165,
        name: "Chicken BBQ Pizza",
        category: "pizza",
        price: 200,
        type: "nonveg"
    },

    {
        id: 166,
        name: "Chicken Tikka Pizza",
        category: "pizza",
        price: 200,
        type: "nonveg"
    },

    {
        id: 167,
        name: "Janata Special Pizza",
        category: "pizza",
        price: 380,
        type: "nonveg",
        badge: "Special"
    },

    {
        id: 168,
        name: "Chicken Keema Pizza",
        category: "pizza",
        price: 230,
        type: "nonveg"
    },


    // =====================================================
    // BURGER / SANDWICH / PASTA
    // =====================================================

    {
        id: 169,
        name: "Veg Burger",
        category: "veg",
        price: 99,
        type: "veg"
    },

    {
        id: 170,
        name: "Paneer Burger",
        category: "veg",
        price: 150,
        type: "veg"
    },

    {
        id: 171,
        name: "Mozzarella Stick Sandwich",
        category: "veg",
        price: 150,
        type: "veg"
    },

    {
        id: 172,
        name: "Vegetable Sandwich",
        category: "veg",
        price: 150,
        type: "veg"
    },

    {
        id: 173,
        name: "Paneer Sandwich",
        category: "veg",
        price: 150,
        type: "veg"
    },

    {
        id: 174,
        name: "Veg Pasta",
        category: "veg",
        price: 120,
        type: "veg"
    },

    {
        id: 175,
        name: "Non-Veg Pasta",
        category: "chicken",
        price: 150,
        type: "nonveg"
    },

    {
        id: 176,
        name: "Grill Chicken Burger",
        category: "chicken",
        price: 150,
        type: "nonveg"
    },

    {
        id: 177,
        name: "Chicken Tikka Burger",
        category: "chicken",
        price: 150,
        type: "nonveg"
    },

    {
        id: 178,
        name: "Grill Chicken Sandwich",
        category: "chicken",
        price: 150,
        type: "nonveg"
    },

    {
        id: 179,
        name: "Crispy Chicken Sandwich",
        category: "chicken",
        price: 150,
        type: "nonveg"
    },


    // =====================================================
    // SIDE DISH
    // =====================================================

    {
        id: 180,
        name: "Green Salad",
        category: "veg",
        price: 60,
        type: "veg"
    },

    {
        id: 181,
        name: "Onion Salad",
        category: "veg",
        price: 40,
        type: "veg"
    },

    {
        id: 182,
        name: "Masala Papad",
        category: "veg",
        price: 30,
        type: "veg"
    },

    {
        id: 183,
        name: "Papad",
        category: "veg",
        price: 15,
        type: "veg"
    },


    // =====================================================
    // BIRYANI
    // =====================================================

    {
        id: 184,
        name: "Chicken Biryani",
        category: "biryani",
        price: 130,
        type: "nonveg",
        badge: "Popular"
    },

    {
        id: 185,
        name: "Chicken Biryani (Half)",
        category: "biryani",
        price: 90,
        type: "nonveg"
    },

    {
        id: 186,
        name: "Hyderabadi Chicken Biryani",
        category: "biryani",
        price: 170,
        type: "nonveg"
    },

    {
        id: 187,
        name: "Hyderabadi Chicken Biryani (Half)",
        category: "biryani",
        price: 120,
        type: "nonveg"
    },

    {
        id: 188,
        name: "Special Chicken Dum Biryani",
        category: "biryani",
        price: 180,
        type: "nonveg",
        badge: "Bestseller"
    },

    {
        id: 189,
        name: "Special Chicken Dum Biryani (Half)",
        category: "biryani",
        price: 120,
        type: "nonveg"
    },

    {
        id: 190,
        name: "Mutton Biryani",
        category: "biryani",
        price: 170,
        type: "nonveg",
        badge: "Popular"
    },

    {
        id: 191,
        name: "Mutton Biryani (Half)",
        category: "biryani",
        price: 100,
        type: "nonveg"
    },

    {
        id: 192,
        name: "Special Dum Mutton Biryani",
        category: "biryani",
        price: 200,
        type: "nonveg",
        badge: "Special"
    },

    {
        id: 193,
        name: "Special Dum Mutton Biryani (Half)",
        category: "biryani",
        price: 140,
        type: "nonveg"
    },


    // =====================================================
    // CHINESE / OTHERS
    // =====================================================

    {
        id: 194,
        name: "Soup",
        category: "soup",
        price: 100,
        type: "veg"
    },

    {
        id: 195,
        name: "Chicken 66",
        category: "chinese",
        price: null,
        type: "nonveg"
    },

    {
        id: 196,
        name: "Chicken Chilli Boneless",
        category: "chinese",
        price: null,
        type: "nonveg"
    },

    {
        id: 197,
        name: "Chicken Crispy",
        category: "chinese",
        price: null,
        type: "nonveg"
    },

    {
        id: 198,
        name: "Chicken Chatpata",
        category: "chinese",
        price: 150,
        type: "nonveg"
    },

    {
        id: 199,
        name: "Chicken Chowmein",
        category: "chinese",
        price: 90,
        type: "nonveg"
    },

    {
        id: 200,
        name: "Egg Chicken Chowmein",
        category: "chinese",
        price: 70,
        type: "nonveg"
    },

    {
        id: 201,
        name: "Chicken Chowmein (Half)",
        category: "chinese",
        price: 100,
        type: "nonveg"
    },

    {
        id: 202,
        name: "Mix Chowmein",
        category: "chinese",
        price: 80,
        type: "nonveg"
    },

    {
        id: 203,
        name: "Janata Special Chowmein",
        category: "chinese",
        price: 180,
        type: "nonveg",
        badge: "Special"
    }

];



/* =========================================================
   2. DOM ELEMENTS
========================================================= */

const menuItems = document.getElementById("menuItems");

const menuSearch = document.getElementById("menuSearch");

const clearSearch = document.getElementById("clearSearch");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const itemCount =
    document.getElementById("itemCount");

const menuTitle =
    document.getElementById("menuTitle");

const noResults =
    document.getElementById("noResults");

const resetMenu =
    document.getElementById("resetMenu");

const cartCount =
    document.getElementById("cartCount");

const bottomCartCount =
    document.getElementById("bottomCartCount");

const bottomCartTotal =
    document.getElementById("bottomCartTotal");

const menuCartBar =
    document.getElementById("menuCartBar");

const toast =
    document.getElementById("toast");

const toastProduct =
    document.getElementById("toastProduct");

const currentYear =
    document.getElementById("currentYear");



/* =========================================================
   3. CURRENT FILTER
========================================================= */

let currentCategory = "all";

let currentSearch = "";



/* =========================================================
   4. CART
========================================================= */

let cart =
    JSON.parse(localStorage.getItem("janataCart")) || [];



/* =========================================================
   5. CATEGORY ICON
========================================================= */

function getCategoryIcon(category) {

    const icons = {

        biryani: "🍚",

        chicken: "🍗",

        mutton: "🥩",

        fish: "🐟",

        veg: "🥬",

        tandoori: "🔥",

        chinese: "🥡",

        pizza: "🍕",

        roll: "🌯",

        soup: "🍲",

        bread: "🫓",

        rice: "🍚",

        egg: "🥚"

    };

    return icons[category] || "🍽️";
}



/* =========================================================
   6. CATEGORY NAME
========================================================= */

function categoryName(category) {

    const names = {

        biryani: "Biryani",

        chicken: "Chicken",

        mutton: "Mutton",

        fish: "Fish",

        veg: "Vegetarian",

        tandoori: "Tandoori",

        chinese: "Chinese",

        pizza: "Pizza",

        roll: "Roll",

        soup: "Soup",

        bread: "Indian Bread",

        rice: "Rice",

        egg: "Egg"

    };

    return names[category] || "Menu";
}



/* =========================================================
   7. RENDER MENU
========================================================= */

function renderMenu() {

    const filteredItems = menuData.filter(item => {

        const categoryMatch =
            currentCategory === "all" ||
            item.category === currentCategory;

        const searchMatch =
            item.name
                .toLowerCase()
                .includes(currentSearch.toLowerCase());

        return categoryMatch && searchMatch;

    });


    menuItems.innerHTML = "";


    itemCount.textContent = filteredItems.length;


    if (currentCategory === "all") {

        menuTitle.textContent = "All Menu Items";

    } else {

        menuTitle.textContent =
            categoryName(currentCategory);

    }


    if (filteredItems.length === 0) {

        noResults.classList.add("show");

        menuItems.style.display = "none";

        return;

    }


    noResults.classList.remove("show");

    menuItems.style.display = "grid";


    filteredItems.forEach((item, index) => {

        const card =
            document.createElement("article");

        card.className = "menu-item-card";

        card.style.animationDelay =
            `${Math.min(index * 0.03, 0.3)}s`;


        const hasPrice =
            item.price !== null &&
            item.price !== undefined;


        card.innerHTML = `

            <div class="menu-item-image">

                <div class="menu-item-placeholder">
                    ${getCategoryIcon(item.category)}
                </div>


                <span class="food-type ${item.type}">
                </span>


                ${
                    item.badge
                    ?
                    `<span class="item-badge">
                        ${item.badge}
                    </span>`
                    :
                    ""
                }

            </div>


            <div class="menu-item-content">

                <span class="menu-item-category">
                    ${categoryName(item.category)}
                </span>


                <h3>
                    ${item.name}
                </h3>


                <p class="menu-item-description">
                    Freshly prepared with quality ingredients
                    and Janata Restaurant's signature flavours.
                </p>


                <div class="menu-item-bottom">


                    ${
                        hasPrice
                        ?
                        `
                        <div class="menu-price">
                            <span>₹</span>
                            ${item.price}
                        </div>
                        `
                        :
                        `
                        <div class="price-unavailable">
                            Price unavailable
                        </div>
                        `
                    }


                    <button
                        class="menu-add-btn"
                        data-id="${item.id}"
                        ${hasPrice ? "" : "disabled"}
                    >

                        <i class="fa-solid fa-plus"></i>

                        ${hasPrice ? "Add" : "N/A"}

                    </button>

                </div>

            </div>

        `;


        menuItems.appendChild(card);

    });

}



/* =========================================================
   8. SEARCH
========================================================= */

menuSearch.addEventListener("input", function () {

    currentSearch = this.value.trim();

    renderMenu();

});


clearSearch.addEventListener("click", () => {

    menuSearch.value = "";

    currentSearch = "";

    renderMenu();

    menuSearch.focus();

});



/* =========================================================
   9. CATEGORY FILTER
========================================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        currentCategory =
            button.dataset.category;


        renderMenu();


        const menuSection =
            document.querySelector(".menu-section");


        menuSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});



/* =========================================================
   10. RESET MENU
========================================================= */

resetMenu.addEventListener("click", () => {

    currentCategory = "all";

    currentSearch = "";

    menuSearch.value = "";


    filterButtons.forEach(btn => {

        btn.classList.remove("active");

        if (btn.dataset.category === "all") {

            btn.classList.add("active");

        }

    });


    renderMenu();

});



/* =========================================================
   11. ADD TO CART
========================================================= */

menuItems.addEventListener("click", event => {

    const button =
        event.target.closest(".menu-add-btn");


    if (!button || button.disabled) {

        return;

    }


    const id =
        Number(button.dataset.id);


    const product =
        menuData.find(item => item.id === id);


    if (!product || product.price === null) {

        return;

    }


    const existingProduct =
        cart.find(item => item.id === id);


    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            category: product.category,

            type: product.type,

            quantity: 1

        });

    }


    saveCart();

    updateCart();

    showToast(product.name);


    const originalHTML =
        button.innerHTML;


    button.classList.add("added");


    button.innerHTML = `

        <i class="fa-solid fa-check"></i>

        Added

    `;


    setTimeout(() => {

        button.classList.remove("added");

        button.innerHTML = originalHTML;

    }, 900);

});



/* =========================================================
   12. SAVE CART
========================================================= */

function saveCart() {

    localStorage.setItem(
        "janataCart",
        JSON.stringify(cart)
    );

}



/* =========================================================
   13. UPDATE CART
========================================================= */

function updateCart() {

    const totalQuantity =
        cart.reduce(

            (total, item) =>
                total + item.quantity,

            0

        );


    const totalPrice =
        cart.reduce(

            (total, item) =>
                total +
                (item.price * item.quantity),

            0

        );


    cartCount.textContent =
        totalQuantity;


    bottomCartCount.textContent =
        totalQuantity;


    bottomCartTotal.textContent =
        `₹${totalPrice.toFixed(2)}`;


    if (totalQuantity > 0) {

        menuCartBar.classList.add("show");

    } else {

        menuCartBar.classList.remove("show");

    }

}



/* =========================================================
   14. TOAST
========================================================= */

let toastTimer;


function showToast(productName) {

    toastProduct.textContent =
        productName;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2200);

}



/* =========================================================
   15. URL CATEGORY
   Example:
   menu.html?category=biryani
========================================================= */

function loadCategoryFromURL() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const category =
        params.get("category");


    if (!category) {

        return;

    }


    const validCategory =
        [...filterButtons].some(

            button =>
                button.dataset.category === category

        );


    if (!validCategory) {

        return;

    }


    currentCategory = category;


    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

}



/* =========================================================
   16. MOBILE NAVBAR
========================================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

const mobileOverlay =
    document.getElementById("mobileOverlay");


function closeMobileMenu() {

    navLinks?.classList.remove("active");

    mobileOverlay?.classList.remove("active");

    document.body.classList.remove("menu-open");


    if (menuToggle) {

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

}


menuToggle?.addEventListener("click", () => {

    const isOpen =
        navLinks.classList.contains("active");


    if (isOpen) {

        closeMobileMenu();

    } else {

        navLinks.classList.add("active");

        mobileOverlay.classList.add("active");

        document.body.classList.add("menu-open");


        menuToggle.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    }

});


mobileOverlay?.addEventListener(
    "click",
    closeMobileMenu
);



/* =========================================================
   17. YEAR
========================================================= */

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}



/* =========================================================
   18. INITIALIZE
========================================================= */

loadCategoryFromURL();

renderMenu();

updateCart();