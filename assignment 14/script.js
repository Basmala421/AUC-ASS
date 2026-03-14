const flowerNameEl = document.getElementById("flowerName");
const flowerInfoEl = document.getElementById("flowerInfo");
const btn = document.getElementById("btn");

const flowers = [
  {
    name: "Rose",
    info: "Symbol of love and beauty, known for its fragrant scent and variety of colors from red to white and yellow. Widely cultivated in gardens and used in perfume production."
  },
  {
    name: "Jasmine",
    info: "Small white flower with a strong distinctive fragrance, used in tea and perfume making. Symbolizes purity and simplicity."
  },
  {
    name: "Tulip",
    info: "Famous Dutch flower that comes in vibrant colors, symbolizes perfect love and spring. Grown from bulbs and blooms in spring."
  },
  {
    name: "Lotus",
    info: "Sacred flower in Asian cultures, grows in water and symbolizes purity and spiritual enlightenment. Its roots are edible."
  },
  {
    name: "Sunflower",
    info: "Large yellow flower that follows the sun's movement, symbolizes happiness and positivity. Its seeds are rich in beneficial oils."
  },
  {
    name: "Orchid",
    info: "Luxurious tropical flower with unique shapes and colors, symbolizes beauty and strength. Requires special care to grow."
  },
  {
    name: "Lily",
    info: "Elegant flower with a fragrant scent, symbolizes purity and innocence. Used in special occasions and weddings."
  },
  {
    name: "Carnation",
    info: "Perennial flower in multiple colors, symbolizes everlasting love and appreciation. Easy to grow and lasts long after cutting."
  },
  {
    name: "Violet",
    info: "Small purple flower, symbolizes modesty and faithfulness. Grows in shade and used in traditional medicine."
  },
  {
    name: "Chrysanthemum",
    info: "Autumn flower in warm colors, symbolizes happiness and longevity in Asian culture. Used in tea making."
  },
  {
    name: "Dahlia",
    info: "Large Mexican flower with diverse shapes, symbolizes dignity and elegance. Blooms in summer and fall."
  },
  {
    name: "Camellia",
    info: "Beautiful oriental flower, symbolizes admiration and perfection. Its leaves are used in green tea production."
  },
  {
    name: "Cherry Blossom",
    info: "Delicate pink Japanese flower, symbolizes life's beauty and brevity. Its blooming season is celebrated annually in Japan."
  },
  {
    name: "Gardenia",
    info: "White flower with an intense sweet fragrance, symbolizes purity and secret love. Popular in perfumes and decorations."
  },
  {
    name: "Magnolia",
    info: "Large ancient flower, symbolizes nobility and dignity. One of the oldest flowering plants on Earth."
  },
  {
    name: "Peony",
    info: "Large fragrant flower with layered petals, symbolizes prosperity and good fortune. Blooms in late spring."
  },
  {
    name: "Lavender",
    info: "Purple aromatic flower, symbolizes devotion and calm. Used in aromatherapy and essential oils."
  },
  {
    name: "Hibiscus",
    info: "Tropical flower with large vibrant petals, symbolizes delicate beauty. Used in teas and natural dyes."
  },
  {
    name: "Iris",
    info: "Elegant flower with sword-shaped leaves, symbolizes wisdom and faith. Named after the Greek goddess of the rainbow."
  },
  {
    name: "Poppy",
    info: "Delicate flower with papery petals, symbolizes remembrance and peace. Some varieties are used medicinally."
  }
];

let getRandomFlower = () => {
  
  flowerNameEl.classList.remove("fade");
  flowerInfoEl.classList.remove("fade");
  
  
  const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
  
  
  setTimeout(() => {
    flowerNameEl.textContent = randomFlower.name;
    flowerInfoEl.textContent = randomFlower.info;
    
    
    flowerNameEl.classList.add("fade");
    flowerInfoEl.classList.add("fade");
  }, 100);
};

btn.addEventListener("click", getRandomFlower);
getRandomFlower();