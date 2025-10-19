import React, { useState, useEffect } from 'react';

/********************
 * Generic Restaurant Menu
 ********************/
export function RestaurantMenu({ name, tagline = 'Delicious food & quick delivery', items: initialItemsProp = [] }) {
  // WhatsApp recipient number (no +, spaces, or dashes). Change here if needed.
  const WA_NUMBER = '7619328779';
  const [items, setItems] = useState(initialItemsProp.map(i => ({ ...i, qty: 0 })));
  const [viewOpen, setViewOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setItems(initialItemsProp.map(i => ({ ...i, qty: 0 })));
    setSearch('');
  }, [initialItemsProp]);

  function changeQty(id, delta) {
    setItems(prev => prev.map(it => it.id === id ? { ...it, qty: Math.max(0, it.qty + delta) } : it));
  }

  const totalItems = items.reduce((s, it) => s + it.qty, 0);
  const totalPrice = items.reduce((s, it) => s + it.qty * it.price, 0);

  function whatsappMessage() {
    if (totalItems === 0) return '';
    const lines = items.filter(i => i.qty > 0).map(i => `${i.qty} x ${i.name} — ₹${i.qty * i.price}`);
    const msg = `Hello, I'd like to order from ${name}:\n${lines.join('\n')}\nTotal: ₹${totalPrice}`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  const visibleItems = items.filter(i => i.name.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-2xl shadow-md">
      <header className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold">{name}</h1>
          <p className="text-sm text-gray-500">{tagline}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600">Items: <strong>{totalItems}</strong></div>
          <div className="text-lg font-bold">₹{totalPrice}</div>
        </div>
      </header>

      {/* Search input */}
      <div className="mb-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search items..."
          className="w-full px-3 py-2 rounded-md border focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        {visibleItems.length === 0 ? (
          <div className="p-3 text-center text-sm text-gray-500">No items found.</div>
        ) : (
          visibleItems.map(item => (
            <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-gray-500">₹{item.price}</div>
                {item.desc && <div className="text-xs text-gray-400 mt-0.5">{item.desc}</div>}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => changeQty(item.id, -1)} className="px-3 py-1 rounded-md border">➖</button>
                <div className="w-6 text-center">{item.qty}</div>
                <button onClick={() => changeQty(item.id, +1)} className="px-3 py-1 rounded-md border">➕</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View Items (appears above Send on WhatsApp) */}
      {totalItems > 0 && (
        <div className="mt-4">
          <button
            onClick={() => setViewOpen(v => !v)}
            className="w-full mb-3 py-2 rounded-lg border font-semibold bg-gray-100 hover:bg-gray-200"
          >
            {viewOpen ? 'Hide Items' : 'View Items'}
          </button>

          {viewOpen && (
            <div className="p-3 rounded-lg border bg-gray-50">
              <h3 className="font-semibold mb-2">Selected items</h3>
              <ul className="text-sm space-y-1">
                {items.filter(i => i.qty > 0).map(i => (
                  <li key={i.id}>{i.qty} × {i.name} — ₹{i.qty * i.price}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <footer className="mt-4 flex gap-2">
        <a
          href={totalItems > 0 ? whatsappMessage() : undefined}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 text-center py-2 rounded-lg font-semibold ${
            totalItems > 0 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600 cursor-not-allowed'
          }`}
        >
          Send on WhatsApp
        </a>
        <button
          onClick={() => setItems(initialItemsProp.map(i => ({ ...i, qty: 0 })))}
          className="px-4 py-2 rounded-lg border"
        >
          Reset
        </button>
      </footer>
    </div>
  );
}

/********************
 * Pataka - Mannar's (Menu #2)
 ********************/
export function PatakaMannarsMenu() {
  const categories = {
    'Chaat Family': [
      { id: 1001, name: 'Mr Aloo Chaat', price: 79 },
      { id: 1002, name: 'Mr Aloo Puri', price: 79 },
      { id: 1003, name: 'Mr Aloo Tikki Chole', price: 89 },
      { id: 1004, name: 'Mr Chilly Dhokla', price: 79 },
      { id: 1005, name: 'Mr Cutlet Chole', price: 89 },
      { id: 1006, name: 'Mr Dahi Tikki', price: 99 },
      { id: 1007, name: 'Mr Methi Dahi Papdi Chaat', price: 99 },
      { id: 1008, name: 'Mr Pani Puri', price: 52 },
      { id: 1009, name: 'Mr Papadi Chaat Masala', price: 79 },
      { id: 1010, name: 'Mr Plain Kachori [1 Pc]', price: 37 },
      { id: 1011, name: 'Mr Plain Punjabi Aloo Samosa [1 Pc]', price: 15 },
      { id: 1012, name: 'Mr Plain Veg Cutlet [1 Pc]', price: 37 },
      { id: 1013, name: 'Mr Raj Kachori', price: 109 },
      { id: 1014, name: 'Mr Rasgulla Chaat', price: 99 },
      { id: 1015, name: 'Mr Samosa Chole', price: 89 },
      { id: 1016, name: 'Mr Suka Puri', price: 39 },
      { id: 1017, name: 'Mrs Aloo Tikki [2 Pcs]', price: 37 },
      { id: 1018, name: 'Mrs Bhel Puri', price: 79 },
      { id: 1019, name: 'Mrs Channa Masala Chaat', price: 79 },
      { id: 1020, name: 'Mrs Channa Mot Chaat', price: 79 },
      { id: 1021, name: 'Mrs Dabeli', price: 59 },
      { id: 1022, name: 'Mrs Dahi Papadi Chaat', price: 99 },
      { id: 1023, name: 'Mrs Jalmuri [Kolkata Style]', price: 79 },
      { id: 1024, name: 'Mrs Kachori Chole', price: 89 },
      { id: 1025, name: 'Mrs Lachha Tokri', price: 129 },
      { id: 1026, name: 'Mrs Palak Chaat', price: 89 },
      { id: 1027, name: 'Mrs Spring Roll', price: 79 },
      { id: 1028, name: 'Ms Churmur Chaat', price: 79 },
      { id: 1029, name: 'Ms Dahi Bhalla', price: 99 },
      { id: 1030, name: 'Ms Dahi Cutlet', price: 99 },
      { id: 1031, name: 'Ms Dahi Kachori', price: 99 },
      { id: 1032, name: 'Ms Dahi Puri', price: 99 },
      { id: 1033, name: 'Ms Dahi Samosa', price: 99 },
      { id: 1034, name: 'Ms Masala Puri', price: 59 },
      { id: 1035, name: 'Ms Methi Masala Papdi Chaat', price: 70 },
      { id: 1036, name: 'Ms Sev Puri', price: 79 },
      { id: 1037, name: 'Mysuru Special Methi Papdi Chaat', price: 99 },
      { id: 1038, name: 'Pataka Chaat', price: 79 }
    ],

    'Pav Family': [
      { id: 1201, name: 'Mr Extra Pav', price: 39 },
      { id: 1202, name: 'Mr Paneer Pav Bhaji', price: 149 },
      { id: 1203, name: 'Mrs Cheese Pav Bhaji', price: 149 },
      { id: 1204, name: 'Mrs Cheese Vada Pav', price: 69 },
      { id: 1205, name: 'Ms Pav Bhaji', price: 119 },
      { id: 1206, name: 'Ms Samosa Pav', price: 40 },
      { id: 1207, name: 'Ms Vada Pav', price: 42 }
    ],

    'Paratha Family': [
      { id: 1301, name: 'Mr Ajwain Paratha', price: 109 },
      { id: 1302, name: 'Mr Aloo Methi Paratha', price: 119 },
      { id: 1303, name: 'Mr Gobi Paratha', price: 119 },
      { id: 1304, name: 'Mr Onion Paratha', price: 119 },
      { id: 1305, name: 'Mrs Aloo Onion Paratha', price: 129 },
      { id: 1306, name: 'Mrs Cheese Corn Paratha', price: 159 },
      { id: 1307, name: 'Ms Aloo Paratha', price: 109 },
      { id: 1308, name: 'Ms Methi Paratha', price: 99 }
    ],

    'Sandwich Family': [
      { id: 1401, name: 'Mr Onion Chilly Sandwich', price: 99 },
      { id: 1402, name: 'Mr Paneer Chilly Sandwich', price: 129 },
      { id: 1403, name: 'Mr Veg Grill Sandwich', price: 109 },
      { id: 1404, name: 'Mrs Babycorn Grill Sandwich', price: 99 },
      { id: 1405, name: 'Mrs Cheese Grill Sandwich', price: 129 },
      { id: 1406, name: 'Ms Bhaji Grill Sandwich', price: 99 },
      { id: 1407, name: 'Ms Extra Cheese', price: 25 }
    ],

    'Tawa Pulav Family': [
      { id: 1501, name: 'Mr American Corn Pulav', price: 199 },
      { id: 1502, name: 'Mr Veg Pulav', price: 199 },
      { id: 1503, name: 'Ms Aloo Pulav', price: 199 },
      { id: 1504, name: 'Ms Cheese Pulav', price: 229 },
      { id: 1505, name: 'Ms Paneer Pulav', price: 219 }
    ],

    'Milkshake Family': [
      { id: 1601, name: 'Butter Scotch Milk Shake', price: 121.90 },
      { id: 1602, name: 'Master Ferrero Milk Shake', price: 159 },
      { id: 1603, name: 'Mr Choco Milk Shake', price: 129 },
      { id: 1604, name: 'Mr Oreo Milk Shake', price: 129 },
      { id: 1605, name: 'Mrs Kitkat Milk Shake', price: 129 },
      { id: 1606, name: 'Mrs Mango Milk Shake', price: 129 },
      { id: 1607, name: 'Ms Strawberry Milk Shake', price: 129 },
      { id: 1608, name: 'Ms Vanilla Milk Shake', price: 129 }
    ],

    'Mojito & Coolers Family': [
      { id: 1701, name: 'Mr Chilly Gauva Mojito', price: 99 },
      { id: 1702, name: 'Mr Lime Soda Sweet / Salt', price: 49 },
      { id: 1703, name: 'Mr Tender Coconut Mojito', price: 99 },
      { id: 1704, name: 'Mrs Litchi Cooler [Soda Base]', price: 99 },
      { id: 1705, name: 'Mrs Passion Fruit Mojito', price: 99 },
      { id: 1706, name: 'Ms Lime Juice Sweet / Salt', price: 49 },
      { id: 1707, name: 'Ms Strawberry Mojito', price: 99 },
      { id: 1708, name: 'Ms Water Melon Mojito', price: 99 },
      { id: 1709, name: 'Seasonal Fresh Juice', price: 79 }
    ],

    'Lassi Family': [
      { id: 1801, name: 'Mr Chocolate Lassi', price: 89 },
      { id: 1802, name: 'Mrs Mango Flv Lassi', price: 89 },
      { id: 1803, name: 'Mrs Strawberry Lassi', price: 89 },
      { id: 1804, name: 'Ms Lassi Sweet / Salt', price: 79 },
      { id: 1805, name: 'Ms Vanilla Flv Lassi', price: 89 }
    ],

    'Sweet Family': [
      { id: 1901, name: 'Mr Jamoon', price: 29 },
      { id: 1902, name: 'Mr Jamoon With Rabdi', price: 79 },
      { id: 1903, name: 'Mr Pure Ghee Dahi Jalebi', price: 119 },
      { id: 1904, name: 'Mrs Pure Ghee Honey Jalebi', price: 119 },
      { id: 1905, name: 'Mrs Rabdi Jalebi', price: 149 },
      { id: 1906, name: 'Mrs Shahi Tukda [Pure Ghee]', price: 129 },
      { id: 1907, name: 'Ms Malpua With Rabdi', price: 99 },
      { id: 1908, name: 'Ms Pure Ghee Jalebi 1/2 Kg', price: 579 },
      { id: 1909, name: 'Ms Pure Ghee Jalebi 1/4 Kg', price: 279 },
      { id: 1910, name: 'Ms Pure Ghee Jalebi 1 Kg', price: 1179 },
      { id: 1911, name: 'Ms Pure Ghee Jalebi Plate', price: 99 },
      { id: 1912, name: 'Mr Rabdi', price: 99 }
    ],

    'Extras': [
      { id: 2001, name: 'Pani Puri Packet (100 Nos)', price: 110 }
    ]
  };

  const categoryNames = Object.keys(categories);
  const [selected, setSelected] = useState(categoryNames[0]);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-2">Pataka - Mannar's</h2>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {categoryNames.map(cat => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-3 py-1 rounded-full border ${selected === cat ? 'bg-green-500 text-white' : 'bg-white text-gray-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>
      <RestaurantMenu
        name={`Pataka - Mannar's — ${selected}`}
        tagline={`${selected} • Temporarily closed for dining`}
        items={categories[selected]}
      />
    </div>
  );
}

/********************
 * App – All Restaurants (Amrutha, Pataka, Aigiri, Kailash Parbat, Amruth Gobi Centre)
 ********************/
export function RestaurantList() {
  // Amrutha (now Amrutha Veg)
  const amruthaCategories = {
    'South Indian': [
      { id: 3101, name: 'Idli 1 No', price: 45 },
      { id: 3102, name: 'Idli 2 Nos', price: 55 },
      { id: 3103, name: 'Uddina Vada 1 No', price: 45 },
      { id: 3104, name: '1 Idli & 1 Vada', price: 60 },
      { id: 3105, name: '2 Idli & 1 Vada', price: 75 },
      { id: 3106, name: 'Kesari Bath', price: 50 },
      { id: 3107, name: 'Khara Bath', price: 50 },
      { id: 3108, name: 'Chow Chow Bath', price: 75 },
      { id: 3109, name: 'Shavige Bath', price: 65 },
      { id: 3110, name: 'Bisibele Bath', price: 65 },
      { id: 3111, name: 'Pongal', price: 65 },
      { id: 3112, name: 'Rice Bath', price: 65 },
      { id: 3113, name: 'Chapathi 2 Nos', price: 65 },
      { id: 3114, name: 'Ghee Rice', price: 65 },
      { id: 3115, name: 'Parotta 2 Nos', price: 65 },
      { id: 3116, name: 'Poori 3 Nos', price: 65 },
      { id: 3117, name: 'Mangalore Buns 2 Nos', price: 65 }
    ],

    'Dosa': [
      { id: 3120, name: 'Masala Dosa', price: 70 },
      { id: 3121, name: 'Plain Dosa', price: 65 },
      { id: 3122, name: 'Set Masala Dosa 2 Nos', price: 65 },
      { id: 3123, name: 'Onion Dosa', price: 75 },
      { id: 3124, name: 'Tomato Dosa', price: 75 },
      { id: 3125, name: 'Butter Masala Dosa', price: 75 },
      { id: 3126, name: 'Butter Plain Dosa', price: 70 },
      { id: 3127, name: 'Set Dosa 3 Nos', price: 75 },
      { id: 3128, name: 'H.F Set Dosa', price: 60 },
      { id: 3129, name: 'Ragi Dosa 2 Nos', price: 75 },
      { id: 3130, name: 'Open Masala Dosa (Butter)', price: 75 },
      { id: 3131, name: 'Special Dosa', price: 85 },
      { id: 3132, name: 'Rava Dosa', price: 85 },
      { id: 3133, name: 'Rava Onion Dosa', price: 90 }
    ],

    'Meals / Afternoon': [
      { id: 3140, name: 'Meals (South Indian)', price: 105 },
      { id: 3141, name: 'Meals (North)', price: 145 },
      { id: 3142, name: 'Rice Bath', price: 65 },
      { id: 3143, name: 'Rice Sambar', price: 65 },
      { id: 3144, name: 'Bajji / Pakoda / Vada 4 Nos', price: 50 },
      { id: 3145, name: 'Curd Rice', price: 65 },
      { id: 3146, name: 'Chapathi 2 Nos', price: 65 },
      { id: 3147, name: 'Parotta 2 Nos', price: 65 }
    ],

    'North Indian': [
      { id: 3150, name: '2 Roti with 2 Curry', price: 95 },
      { id: 3151, name: '2 Butter Roti with 2 Curry', price: 100 },
      { id: 3152, name: '2 Kulcha with 2 Curry', price: 95 },
      { id: 3153, name: '2 Butter Kulcha with 2 Curry', price: 100 },
      { id: 3154, name: '1 Nan with 2 Curry', price: 95 },
      { id: 3155, name: '1 Butter Nan with 2 Curry', price: 105 },
      { id: 3156, name: '2 Meethi Roti with 2 Curry', price: 95 },
      { id: 3157, name: '1 Aloo Paratha with Curd', price: 95 },
      { id: 3158, name: '1 Stuffed Kulcha with Curd', price: 95 },
      { id: 3159, name: 'Veg Biriyani', price: 115 },
      { id: 3160, name: 'Veg Pulav', price: 115 },
      { id: 3161, name: 'Paneer Biriyani', price: 115 },
      { id: 3162, name: 'Panneer Pulav', price: 115 },
      { id: 3163, name: 'Peas Corn Pulav', price: 135 },
      { id: 3164, name: 'Veg Hyderabadi Biriyani', price: 135 },
      { id: 3165, name: 'Mushroom Biriyani', price: 135 },
      { id: 3166, name: 'Mushroom Pulav', price: 135 },
      { id: 3167, name: 'Kaju Masala', price: 175 }
    ],

    'Curry': [
      { id: 3170, name: 'Dal Fry', price: 105 },
      { id: 3171, name: 'Dal Palak', price: 115 },
      { id: 3172, name: 'Green Peas Masala', price: 115 },
      { id: 3173, name: 'Veg Hyderabadi', price: 115 },
      { id: 3174, name: 'Aloo Gobi Masala', price: 115 },
      { id: 3175, name: 'Veg Kolhapuri', price: 115 },
      { id: 3176, name: 'Aloo Mutter', price: 115 },
      { id: 3177, name: 'Kadai Veg', price: 115 },
      { id: 3178, name: 'Palak Paneer', price: 125 },
      { id: 3179, name: 'Paneer Butter Masala', price: 125 },
      { id: 3180, name: 'Kadai Paneer', price: 125 },
      { id: 3181, name: 'Mushroom Masala', price: 125 },
      { id: 3182, name: 'Special Mix Veg Curry', price: 125 },
      { id: 3183, name: 'Kaju Masala', price: 175 }
    ],

    'Chinese': [
      { id: 3190, name: 'Gobi Manchurian', price: 85 },
      { id: 3191, name: 'Chilli Gobi', price: 105 },
      { id: 3192, name: 'Dry Gobi', price: 85 },
      { id: 3193, name: 'Mushroom Manchurian', price: 115 },
      { id: 3194, name: 'Chilli Mushroom', price: 125 },
      { id: 3195, name: 'Chilli Baby Corn', price: 115 },
      { id: 3196, name: 'Baby Corn Manchurian', price: 105 },
      { id: 3197, name: 'Paneer Manchurian', price: 115 },
      { id: 3198, name: 'Paneer Pakoda', price: 145 },
      { id: 3199, name: 'Mushroom Pakoda', price: 145 },
      { id: 3200, name: 'Fried Rice', price: 85 },
      { id: 3201, name: 'Jeera Rice with Dal', price: 105 },
      { id: 3202, name: 'Palak Fried Rice', price: 105 },
      { id: 3203, name: 'Mushroom Fried Rice', price: 115 },
      { id: 3204, name: 'Paneer Fried Rice', price: 115 },
      { id: 3205, name: 'Schezwan Fried Rice', price: 115 },
      { id: 3206, name: 'Shanghai Fried Rice', price: 115 },
      { id: 3207, name: 'Schezwan Noodles', price: 85 },
      { id: 3208, name: 'Noodles', price: 85 },
      { id: 3209, name: 'Finger Chips', price: 85 }
    ]
  };

  const amruthaCategoryNames = Object.keys(amruthaCategories);
  const [amruthaSelected, setAmruthaSelected] = useState(amruthaCategoryNames[0]);

  // Aigiri Cafe
  const aigiriCategories = {
    'Ghee Dosas': [
      { id: 3001, name: 'Ghee Pudi Open Masala Dosa', price: 120 },
      { id: 3002, name: 'Ghee Pudi Dosa', price: 120 },
      { id: 3003, name: 'Ghee Rava Dosa', price: 120 },
      { id: 3004, name: 'Ghee Onion Dosa', price: 120 },
      { id: 3005, name: 'Ghee Masala Dosa', price: 120 },
      { id: 3006, name: 'Ghee Plain Dosa', price: 110 },
      { id: 3007, name: 'Ghee Set Dosa', price: 110 },
      { id: 3008, name: 'Ghee Salt Dosa', price: 110 },
      { id: 3009, name: 'Ghee Paper Dosa', price: 120 }
    ],
    'Plain Dosas': [
      { id: 3010, name: 'Pudi Open Masala Dosa', price: 120 },
      { id: 3011, name: 'Pudi Dosa', price: 120 },
      { id: 3012, name: 'Rava Dosa', price: 120 },
      { id: 3013, name: 'Onion Dosa', price: 120 },
      { id: 3014, name: 'Masala Dosa', price: 120 },
      { id: 3015, name: 'Plain Dosa', price: 110 },
      { id: 3016, name: 'Set Dosa', price: 110 },
      { id: 3017, name: 'Salt Dosa', price: 110 },
      { id: 3018, name: 'Paper Dosa', price: 120 }
    ],
    'Rice': [
      { id: 3020, name: 'Chow Chow Bath', price: 80 },
      { id: 3021, name: 'Khara Bath', price: 70 },
      { id: 3022, name: 'Kesari Bath', price: 70 },
      { id: 3023, name: 'Bisibele Bath', price: 80 },
      { id: 3024, name: 'Mangalore Puliyogare', price: 80 },
      { id: 3025, name: 'Lemon Rice', price: 80 },
      { id: 3026, name: 'Tomato Bath', price: 80 },
      { id: 3027, name: 'Rice Bath', price: 80 },
      { id: 3028, name: 'Curd Rice', price: 80 }
    ],
    'Ghee Idli': [
      { id: 3030, name: 'Ghee Idly', price: 60 },
      { id: 3031, name: 'Ghee Idly and Vada', price: 80 },
      { id: 3032, name: 'Ghee Plain Thatte Idli', price: 80 },
      { id: 3033, name: 'Ghee Pudi Thatte Idli', price: 90 },
      { id: 3034, name: 'Ghee Plain Idli', price: 60 },
      { id: 3035, name: 'Ghee Pudi Idli', price: 70 },
      { id: 3036, name: 'Ghee Button Ghee Idli', price: 80 }
    ],
    'Idli': [
      { id: 3040, name: 'Idli (2)', price: 50 },
      { id: 3041, name: 'Plain Thatte Idli', price: 60 },
      { id: 3042, name: 'Pudi Thatte Idli', price: 70 },
      { id: 3043, name: 'Thatte Idli with Vada', price: 80 },
      { id: 3044, name: 'Mini Idli', price: 50 },
      { id: 3045, name: 'Button Ghee Idli', price: 80 }
    ],
    'Rotti': [
      { id: 3050, name: 'Akki Rotti', price: 90 },
      { id: 3051, name: 'Plain Akki Rotti', price: 90 },
      { id: 3052, name: 'Ragi Rotti', price: 90 },
      { id: 3053, name: 'Plain Ragi Rotti', price: 90 },
      { id: 3054, name: 'Special Mix Veg Rotti', price: 100 },
      { id: 3055, name: 'Aigiri Special Rotti', price: 110 }
    ],
    'Sweet': [
      { id: 3060, name: 'Kesari Bath', price: 60 },
      { id: 3061, name: 'Sweet Pongal (Sat & Sun)', price: 80 }
    ],
    'Breakfast Combo': [
      { id: 3070, name: 'Idli, Mini Vada, Upma, Khara Bath, Kesari Bath, Mini Ghee Masala Dosa', price: 200 }
    ],
    'Evening': [
      { id: 3080, name: 'Ghee Rava Idli', price: 65 },
      { id: 3081, name: 'Vada', price: 55 },
      { id: 3082, name: 'Mangalore Bajji', price: 65 },
      { id: 3083, name: 'Poori', price: 65 },
      { id: 3084, name: 'Onion Pakoda', price: 55 }
    ],
    'Hot Beverages': [
      { id: 3090, name: 'Coffee', price: 35 },
      { id: 3091, name: 'Filter Coffee', price: 35 },
      { id: 3092, name: 'Tea', price: 35 },
      { id: 3093, name: 'Green Tea', price: 45 },
      { id: 3094, name: 'Badam Milk', price: 50 },
      { id: 3095, name: 'Bournvita / Boost / Horlicks', price: 50 },
      { id: 3096, name: 'Aigiri Filter Coffee', price: 45 },
      { id: 3097, name: 'Aigiri Special Tea', price: 45 },
      { id: 3098, name: 'Aigiri Gold Filter Coffee', price: 60 }
    ]
  };

  // Kailash Parbat (Menu #4)
  const kpCategories = {
    'Chaats': [
      { id: 4101, name: 'Pani Puri', price: 90 },
      { id: 4102, name: 'Dahi Puri', price: 155 },
      { id: 4103, name: 'Bhel Puri', price: 155 },
      { id: 4104, name: 'Dahi Wada', price: 155 },
      { id: 4105, name: 'Papdi Chaat', price: 145 },
      { id: 4106, name: 'Samosa Chaat', price: 165 },
      { id: 4107, name: 'Mix Chaat', price: 175 },
      { id: 4108, name: 'Crispy Corn Basket', price: 165 },
      { id: 4109, name: 'Tikki Chaat', price: 179 },
      { id: 4110, name: 'Sev Puri', price: 165 },
      { id: 4111, name: 'KP Chaat Platter', price: 300 }
    ],
    'House Special Since 1952': [
      { id: 4201, name: 'Chole Bhatura', price: 285 },
      { id: 4202, name: 'Bhatura Platter', price: 435 },
      { id: 4203, name: 'Ragda Samosa (2 Pcs)', price: 164 },
      { id: 4204, name: 'Ragda Pattice (2 Pcs)', price: 174 },
      { id: 4205, name: 'Masala Pav With Papad (2 Pcs)', price: 235 },
      { id: 4206, name: 'Pav Bhaji', price: 224 },
      { id: 4207, name: 'Cheese Pav Bhaji', price: 254 },
      { id: 4208, name: 'Bombay Wada Pav (2 Pcs)', price: 135 },
      { id: 4209, name: 'Borivali Ki Dabeli (2 Pcs)', price: 165 },
      { id: 4210, name: 'Juhu Chowpaty Tawa Pulav With Raita & Papad', price: 334 },
      { id: 4211, name: 'Juhu Chowpaty Cheese Tawa Pulav With Raita & Papad', price: 364 }
    ],
    'Sandwiches': [
      { id: 4301, name: 'Aamchi Mumbai Sandwich', price: 174 },
      { id: 4302, name: 'Veg Sandwich', price: 144 },
      { id: 4303, name: 'Plain Cheese Sandwich', price: 154 },
      { id: 4304, name: 'Veg Cheese Sandwich', price: 174 },
      { id: 4305, name: 'Veg Grill Sandwich', price: 265 },
      { id: 4306, name: 'Veg Cheese Grill Sandwich', price: 295 },
      { id: 4307, name: 'Pattice Cheese Grill Sandwich', price: 305 }
    ],
    'Cold Beverages': [
      { id: 4401, name: 'Nimbu Paani (200 Ml)', price: 79 },
      { id: 4402, name: 'Masala Chaas (200 Ml)', price: 100 },
      { id: 4403, name: 'Sweet Lassi (200 Ml)', price: 110 },
      { id: 4404, name: 'Mango Lassi (200 Ml)', price: 120 },
      { id: 4405, name: 'Desi Kala Khatta (200 Ml)', price: 84 },
      { id: 4406, name: 'Cold Coffee (200 Ml)', price: 114 },
      { id: 4407, name: 'Lemon Iced Tea (200 Ml)', price: 74 }
    ],
    'Sides': [
      { id: 4501, name: 'Papad (1 Pc)', price: 49 },
      { id: 4502, name: 'Mix Veg Raita', price: 114 },
      { id: 4503, name: 'Plain Curd', price: 84 },
      { id: 4504, name: 'Fresh Green Salad', price: 164 },
      { id: 4505, name: 'Boondi Raita', price: 94 }
    ],
    'Desserts': [
      { id: 4601, name: 'Gulab Jamun (2 Pcs)', price: 134 },
      { id: 4602, name: 'Gulab Jamun With Rabdi (2 Pcs)', price: 194 },
      { id: 4603, name: 'Falooda Kulfi', price: 224 },
      { id: 4604, name: 'Malai Rabdi (100 Gms)', price: 174 },
      { id: 4605, name: 'Royal Falooda', price: 264 }
    ]
  };

  // Amruth Gobi Centre (Menu #5)
  const agcCategories = {
    'Combos': [
      { id: 5101, name: 'Fried Rice Mixed Gobi Manchurian', price: 89 },
      { id: 5102, name: 'Noodles Mixed Gobi Manchurian', price: 88 }
    ],
    'Starters': [
      { id: 5201, name: 'Gobi Manchurian', price: 89 },
      { id: 5202, name: 'Dry Gobi', price: 89 },
      { id: 5203, name: 'Chilli Gobi Manchurian', price: 110, desc: 'Chilli gobi manchurian.' }
    ],
    'Fried Rice and Noodles': [
      { id: 5301, name: 'Fried Rice', price: 80 },
      { id: 5302, name: 'Noodles', price: 88 }
    ]
  };

  // Compute category name lists ONCE here (avoid duplicate declarations)
  const aigiriCategoryNames = Object.keys(aigiriCategories);
  const kpCategoryNames = Object.keys(kpCategories);
  const agcCategoryNames = Object.keys(agcCategories);

  const [aigiriSelected, setAigiriSelected] = useState(aigiriCategoryNames[0]);
  const [kpSelected, setKpSelected] = useState(kpCategoryNames[0]);
  const [agcSelected, setAgcSelected] = useState(agcCategoryNames[0]);

  const [active, setActive] = useState('amrutha');

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex gap-2">
        <button
          onClick={() => setActive('amrutha')}
          className={`px-4 py-2 rounded ${active === 'amrutha' ? 'bg-green-600 text-white' : 'bg-white border'}`}
        >
          Amrutha Veg
        </button>
        <button
          onClick={() => setActive('pataka')}
          className={`px-4 py-2 rounded ${active === 'pataka' ? 'bg-green-600 text-white' : 'bg-white border'}`}
        >
          Pataka - Mannar's
        </button>
        <button
          onClick={() => setActive('aigiri')}
          className={`px-4 py-2 rounded ${active === 'aigiri' ? 'bg-green-600 text-white' : 'bg-white border'}`}
        >
          Aigiri Cafe
        </button>
        <button
          onClick={() => setActive('kailash')}
          className={`px-4 py-2 rounded ${active === 'kailash' ? 'bg-green-600 text-white' : 'bg-white border'}`}
        >
          Kailash Parbat
        </button>
        <button
          onClick={() => setActive('agc')}
          className={`px-4 py-2 rounded ${active === 'agc' ? 'bg-green-600 text-white' : 'bg-white border'}`}
        >
          Amruth Gobi Centre
        </button>
      </div>

      {active === 'amrutha' && (
        <div>
          <div className="max-w-3xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-2">Amrutha Veg</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
              {amruthaCategoryNames.map(cat => (
                <button
                  key={cat}
                  onClick={() => setAmruthaSelected(cat)}
                  className={`px-3 py-1 rounded-full border ${amruthaSelected === cat ? 'bg-green-500 text-white' : 'bg-white text-gray-700'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <RestaurantMenu
              name={`Amrutha Veg — ${amruthaSelected}`}
              tagline={`${amruthaSelected} • Fresh & Tasty`}
              items={amruthaCategories[amruthaSelected]}
            />
          </div>
        </div>
      )}

      {active === 'pataka' && <PatakaMannarsMenu />}

      {active === 'aigiri' && (
        <div>
          <div className="max-w-3xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-2">Aigiri Cafe</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
              {aigiriCategoryNames.map(cat => (
                <button
                  key={cat}
                  onClick={() => setAigiriSelected(cat)}
                  className={`px-3 py-1 rounded-full border ${aigiriSelected === cat ? 'bg-green-500 text-white' : 'bg-white text-gray-700'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <RestaurantMenu
              name={`Aigiri Cafe — ${aigiriSelected}`}
              tagline={`${aigiriSelected} • Fresh & Authentic`}
              items={aigiriCategories[aigiriSelected]}
            />
          </div>
        </div>
      )}

      {active === 'kailash' && (
        <div>
          <div className="max-w-3xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-2">Kailash Parbat</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
              {kpCategoryNames.map(cat => (
                <button
                  key={cat}
                  onClick={() => setKpSelected(cat)}
                  className={`px-3 py-1 rounded-full border ${kpSelected === cat ? 'bg-green-500 text-white' : 'bg-white text-gray-700'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <RestaurantMenu
              name={`Kailash Parbat — ${kpSelected}`}
              tagline={`${kpSelected} • Mumbai-style Veg Favourites`}
              items={kpCategories[kpSelected]}
            />
          </div>
        </div>
      )}

      {active === 'agc' && (
        <div>
          <div className="max-w-3xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-2">Amruth Gobi Centre (Original)</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
              {agcCategoryNames.map(cat => (
                <button
                  key={cat}
                  onClick={() => setAgcSelected(cat)}
                  className={`px-3 py-1 rounded-full border ${agcSelected === cat ? 'bg-green-500 text-white' : 'bg-white text-gray-700'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <RestaurantMenu
              name={`Amruth Gobi Centre — ${agcSelected}`}
              tagline={`${agcSelected} • Indo-Chinese Favourites`}
              items={agcCategories[agcSelected]}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/********************
 * Dev Smoke Tests (console asserts)
 ********************/
function DevTests() {
  useEffect(() => {
    // Empty cart totals
    const items = [{ id: 1, name: 'Test', price: 100, qty: 0 }];
    const totalItems = items.reduce((s, it) => s + it.qty, 0);
    const totalPrice = items.reduce((s, it) => s + it.qty * it.price, 0);
    console.assert(totalItems === 0, 'Expected totalItems to be 0 for empty cart');
    console.assert(totalPrice === 0, 'Expected totalPrice to be 0 for empty cart');

    // Arithmetic test
    const items2 = [
      { id: 2, name: 'A', price: 50, qty: 2 },
      { id: 3, name: 'B', price: 30, qty: 3 }
    ];
    const ti2 = items2.reduce((s, it) => s + it.qty, 0);
    const tp2 = items2.reduce((s, it) => s + it.qty * it.price, 0);
    console.assert(ti2 === 5, 'Expected totalItems to be 5');
    console.assert(tp2 === 190, 'Expected totalPrice to be 190');

    // WhatsApp message format sanity (newlines and Total)
    const fakeName = 'Test Resto';
    const lines = ['1 x Foo — ₹50', '2 x Bar — ₹60'];
    const msg = `Hello, I'd like to order from ${fakeName}:\n${lines.join('\n')}\nTotal: ₹170`;
    const url = `https://wa.me/7619328779?text=${encodeURIComponent(msg)}`;
    const decoded = decodeURIComponent(url.split('text=')[1]);
    console.assert(decoded.includes('\n') && decoded.includes('Total:'), 'WhatsApp message should contain newlines and Total');
    console.assert(url.startsWith('https://wa.me/7619328779?text='), 'WhatsApp link should target the specified number');

    // Search filter sanity (case-insensitive)
    const names = ['Masala Dosa', 'paneer butter', 'NOODLES'];
    const q = 'noo';
    const count = names.filter(n => n.toLowerCase().includes(q.toLowerCase())).length;
    console.assert(count === 1, 'Search should be case-insensitive and find "NOODLES" with query "noo"');

    console.debug('[DevTests] OK – Use UI search to manually verify case-insensitive filtering.');
  }, []);
  return null;
}

export default function App(){
  return (
    <>
      <RestaurantList />
      <DevTests />
    </>
  );
}
