export type FoodType = "veg" | "nonveg";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  type: FoodType;
  image?: string;
  category: string;
}

export const menuCategories = [
  "Biryani",
  "Starters",
  "Main Course",
  "Breads",
  "Rice & Dal",
  "Desserts",
  "Beverages",
] as const;

export const menuItems: MenuItem[] = [
  // BIRYANI
  { id: "b1", name: "Hyderabadi Chicken Biryani", description: "Authentic dum biryani with tender chicken, basmati rice & aromatic spices", price: 299, type: "nonveg", category: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
  { id: "b2", name: "Mutton Biryani", description: "Slow-cooked mutton with fragrant rice & saffron", price: 349, type: "nonveg", category: "Biryani", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80" },
  { id: "b3", name: "Egg Biryani", description: "Boiled eggs with spiced basmati rice", price: 199, type: "nonveg", category: "Biryani", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" },
  { id: "b4", name: "Paneer Biryani", description: "Cottage cheese biryani with rich gravy & herbs", price: 249, type: "veg", category: "Biryani", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80" },
  { id: "b5", name: "Veg Biryani", description: "Mixed vegetables with aromatic rice & spices", price: 199, type: "veg", category: "Biryani", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80" },
  { id: "b6", name: "Prawn Biryani", description: "Succulent prawns with fragrant rice", price: 379, type: "nonveg", category: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
  { id: "b7", name: "Kolkata Biryani", description: "Potato & egg biryani with subtle spices", price: 229, type: "nonveg", category: "Biryani", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80" },
  { id: "b8", name: "Dum Biryani (Veg)", description: "Slow-cooked vegetable biryani in sealed pot", price: 219, type: "veg", category: "Biryani", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80" },

  // STARTERS
  { id: "s1", name: "Chicken 65", description: "Spicy fried chicken with curry leaves", price: 249, type: "nonveg", category: "Starters", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&q=80" },
  { id: "s2", name: "Paneer Tikka", description: "Grilled cottage cheese with mint chutney", price: 199, type: "veg", category: "Starters", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
  { id: "s3", name: "Mutton Seekh Kebab", description: "Minced mutton kebabs on skewers", price: 299, type: "nonveg", category: "Starters", image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80" },
  { id: "s4", name: "Veg Spring Rolls", description: "Crispy rolls with vegetable filling", price: 149, type: "veg", category: "Starters", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
  { id: "s5", name: "Fish Fingers", description: "Crispy fried fish strips with dip", price: 279, type: "nonveg", category: "Starters", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
  { id: "s6", name: "Aloo Tikki", description: "Spiced potato patties with chutney", price: 129, type: "veg", category: "Starters", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
  { id: "s7", name: "Tandoori Chicken", description: "Clay oven roasted chicken with spices", price: 329, type: "nonveg", category: "Starters", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&q=80" },
  { id: "s8", name: "Gobi Manchurian", description: "Crispy cauliflower in spicy sauce", price: 169, type: "veg", category: "Starters", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },

  // MAIN COURSE
  { id: "m1", name: "Butter Chicken", description: "Creamy tomato gravy with tender chicken", price: 299, type: "nonveg", category: "Main Course", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80" },
  { id: "m2", name: "Paneer Butter Masala", description: "Cottage cheese in rich tomato gravy", price: 249, type: "veg", category: "Main Course", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" },
  { id: "m3", name: "Mutton Rogan Josh", description: "Kashmiri lamb curry with aromatic spices", price: 349, type: "nonveg", category: "Main Course", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80" },
  { id: "m4", name: "Dal Makhani", description: "Creamy black lentils slow-cooked overnight", price: 199, type: "veg", category: "Main Course", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },
  { id: "m5", name: "Chicken Curry", description: "Classic Indian chicken curry", price: 249, type: "nonveg", category: "Main Course", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80" },
  { id: "m6", name: "Palak Paneer", description: "Cottage cheese in spinach gravy", price: 229, type: "veg", category: "Main Course", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" },
  { id: "m7", name: "Fish Curry", description: "Coastal style fish in coconut gravy", price: 299, type: "nonveg", category: "Main Course", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
  { id: "m8", name: "Chana Masala", description: "Chickpeas in spicy onion-tomato gravy", price: 179, type: "veg", category: "Main Course", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },

  // BREADS
  { id: "br1", name: "Naan", description: "Soft leavened flatbread", price: 49, type: "veg", category: "Breads", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
  { id: "br2", name: "Butter Naan", description: "Naan brushed with butter", price: 69, type: "veg", category: "Breads", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
  { id: "br3", name: "Garlic Naan", description: "Naan with garlic & herbs", price: 79, type: "veg", category: "Breads", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
  { id: "br4", name: "Roti", description: "Whole wheat flatbread", price: 39, type: "veg", category: "Breads", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
  { id: "br5", name: "Paratha", description: "Layered flaky flatbread", price: 59, type: "veg", category: "Breads", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
  { id: "br6", name: "Tandoori Roti", description: "Clay oven baked whole wheat bread", price: 49, type: "veg", category: "Breads", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },

  // RICE & DAL
  { id: "r1", name: "Jeera Rice", description: "Fragrant basmati rice with cumin", price: 129, type: "veg", category: "Rice & Dal", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80" },
  { id: "r2", name: "Plain Rice", description: "Steamed basmati rice", price: 99, type: "veg", category: "Rice & Dal", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80" },
  { id: "r3", name: "Dal Tadka", description: "Yellow lentils tempered with spices", price: 149, type: "veg", category: "Rice & Dal", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },
  { id: "r4", name: "Dal Fry", description: "Crispy fried lentils with onions", price: 139, type: "veg", category: "Rice & Dal", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },
  { id: "r5", name: "Kadhi Chawal", description: "Yogurt curry with rice", price: 169, type: "veg", category: "Rice & Dal", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },

  // DESSERTS
  { id: "d1", name: "Gulab Jamun", description: "Deep-fried milk balls in sugar syrup", price: 89, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80" },
  { id: "d2", name: "Rasmalai", description: "Soft cheese patties in sweet milk", price: 129, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80" },
  { id: "d3", name: "Kheer", description: "Rice pudding with cardamom & nuts", price: 99, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
  { id: "d4", name: "Gajar Halwa", description: "Carrot pudding with ghee & nuts", price: 119, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80" },
  { id: "d5", name: "Kulfi", description: "Traditional Indian ice cream", price: 79, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80" },
  { id: "d6", name: "Jalebi", description: "Crispy spirals in sugar syrup", price: 69, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80" },
  { id: "d7", name: "Rasgulla", description: "Spongy cheese balls in light syrup", price: 89, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80" },
  { id: "d8", name: "Phirni", description: "Ground rice pudding with saffron", price: 109, type: "veg", category: "Desserts", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },

  // BEVERAGES
  { id: "bv1", name: "Masala Chai", description: "Spiced Indian tea", price: 49, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80" },
  { id: "bv2", name: "Lassi", description: "Sweet or salty yogurt drink", price: 69, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80" },
  { id: "bv3", name: "Mango Lassi", description: "Mango flavored yogurt drink", price: 89, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80" },
  { id: "bv4", name: "Fresh Lime Soda", description: "Lime with soda water", price: 59, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80" },
  { id: "bv5", name: "Sharbat", description: "Traditional rose or khus syrup drink", price: 69, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80" },
  { id: "bv6", name: "Cold Coffee", description: "Iced coffee with cream", price: 99, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80" },
  { id: "bv7", name: "Jal Jeera", description: "Cumin & mint digestive drink", price: 49, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80" },
  { id: "bv8", name: "Thandai", description: "Festive milk with nuts & spices", price: 89, type: "veg", category: "Beverages", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80" },
];
