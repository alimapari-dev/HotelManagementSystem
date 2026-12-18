// Service times use the hotel's local clock.
function dish(name, dietary, description, allergens) {
  return { name, dietary, description, allergens, available: true };
}

export const demoMenus = {
  breakfast: {
    serviceStartTime: "07:00", serviceEndTime: "10:30", preorderCutoffTime: "10:00",
    availableSlots: ["07:30", "08:00", "08:30", "09:00", "09:30", "10:00", "10:15"],
    dishes: [
      dish("Masala dosa", "veg", "Crisp rice and lentil crepe with spiced potatoes, sambar and coconut chutney.", "Mustard, coconut"),
      dish("Kanda poha", "veg", "Turmeric rice flakes with onions, roasted peanuts, coriander and lime.", "Peanuts, mustard"),
      dish("Berry and oat parfait", "veg", "Hung curd layered with toasted oats, berries and pistachios.", "Milk, oats, pistachios"),
      dish("Masala omelette", "non_veg", "Two eggs with green chilli and tomato, served with buttered pav.", "Egg, milk, wheat"),
    ],
  },
  lunch: {
    serviceStartTime: "12:00", serviceEndTime: "15:00", preorderCutoffTime: "14:30",
    availableSlots: ["12:30", "13:00", "13:30", "14:00", "14:30", "14:45"],
    dishes: [
      dish("Dal makhani and jeera rice", "veg", "Slow-cooked black lentils with cream and cumin-scented basmati rice.", "Milk"),
      dish("Paneer tikka wrap", "veg", "Charred paneer and peppers in a whole-wheat roti with mint yoghurt.", "Milk, wheat"),
      dish("Malvani fish curry", "non_veg", "Pomfret in a tangy kokum and coconut gravy with steamed rice.", "Fish, coconut"),
      dish("Chicken biryani", "non_veg", "Saffron rice layered with chicken, caramelised onions and cucumber raita.", "Milk"),
    ],
  },
  dinner: {
    serviceStartTime: "19:00", serviceEndTime: "23:30", preorderCutoffTime: "22:30",
    availableSlots: ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"],
    dishes: [
      dish("Paneer lababdar", "veg", "Paneer in a tomato and cashew sauce with garlic naan.", "Milk, cashews, wheat"),
      dish("Wild mushroom risotto", "veg", "Arborio rice with roasted mushrooms, thyme and aged vegetarian cheese.", "Milk"),
      dish("Butter chicken", "non_veg", "Tandoori chicken in tomato and fenugreek gravy with saffron rice.", "Milk, cashews"),
      dish("Pan-seared salmon", "non_veg", "Salmon with lemon caper butter, green beans and baby potatoes.", "Fish, milk"),
    ],
  },
  outside: {
    serviceStartTime: "10:45", serviceEndTime: "23:55", preorderCutoffTime: "23:40",
    orderingStartTime: "10:30",
    orderingWindows: [
      { start: "10:30", end: "11:30" }, { start: "15:00", end: "18:30" }, { start: "23:00", end: "23:40" },
    ],
    availableSlots: ["10:45", "11:15", "11:45", "15:15", "15:45", "16:15", "16:45", "17:15", "17:45", "18:15", "18:45", "23:15", "23:45"],
    dishes: [
      dish("Bombay grilled sandwich", "veg", "Potato, beetroot, cucumber and coriander chutney on buttered toast.", "Wheat, milk"),
      dish("Dahi puri", "veg", "Crisp puris with potatoes, yoghurt, tamarind chutney and sev.", "Wheat, milk"),
      dish("Chicken kati roll", "non_veg", "Spiced chicken and pickled onions in an egg-coated paratha.", "Wheat, egg, milk"),
      dish("Mango lassi", "veg", "Chilled Alphonso mango and yoghurt with a pinch of cardamom.", "Milk"),
    ],
  },
};
