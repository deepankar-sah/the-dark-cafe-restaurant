export interface MenuItem {
  name: string;
  price: number;
  desc: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  blurb: string;
  image: string;
  items: MenuItem[];
}

export const MENU: MenuCategory[] = [
  {
    id: "starters",
    title: "Tandoori & Starters",
    blurb: "Hot, clay-oven smoked tandoori kebabs and crispy starters served with mint chutney and fresh onions.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZHpF1eomoXexvm2-A3_kA7Z4bgAJvNZ9XaZKi5N3V55KGRbTBplDdL_yWLPU80EeRUtKtEYZ9xP4YKOex2-V6WUkQSk32qNj3bRWNDYQcgdBwfQEFmTB42ELdVKaNm2eLqu0yuep3bLXnX_aH1QyL11XquQl2Y1vA64yL-q5szBtWc3qCQGbhOaiMj02o7lDlrWhWNGJ9fNsYqaw5LBREY9YY0hvUd_2vy53ODB5cwRqDboFBgjFQUXLXQlqT9M4xV2nvI9IC2v9e",
    items: [
      {
        name: "Paneer Tikka",
        price: 240,
        desc: "Pillowy blocks of fresh paneer marinated in tandoori spices and charred in clay oven."
      },
      {
        name: "Paneer Malayi Tikka",
        price: 260,
        desc: "Cashew-cream marinated cottage cheese chunks baked until soft and aromatic."
      },
      {
        name: "Garlic Paneer",
        price: 250,
        desc: "Sautéed paneer bites tossed in burnt garlic oil, capsicum, and spring onions."
      },
      {
        name: "Paneer Chilli Dry",
        price: 240,
        desc: "Wok-tossed crispy paneer with fresh chillies, onions, and dark soy sauce."
      },
      {
        name: "Mushroom Chilli Dry",
        price: 250,
        desc: "Batter-fried button mushrooms tossed in a spicy garlic and soy sauce emulsion."
      },
      {
        name: "Soya Chilli Dry",
        price: 220,
        desc: "High-protein soya chunks stir-fried with green chillies, peppers, and soy."
      },
      {
        name: "Chicken Tandoori Kebab (Half / Full)",
        price: 220,
        desc: "Smoky bone-in tandoori chicken. Price is ₹220 for Half / ₹420 for Full."
      },
      {
        name: "Chicken Banjara Kebab",
        price: 240,
        desc: "Juicy chicken pieces marinated with crushed dry spices, herbs, and yogurt. Full is ₹420."
      },
      {
        name: "Chicken Tikka Kebab",
        price: 270,
        desc: "Succulent boneless chicken skewers roasted in a hot spicy clay oven marinade."
      },
      {
        name: "Chicken Hariyali Kebab",
        price: 270,
        desc: "Boneless chicken marinated in fresh coriander, mint, spinach, and spices."
      },
      {
        name: "Chicken Reshmi Kebab",
        price: 295,
        desc: "Extremely tender chicken skewers coated in a rich cashew-cheese cream paste."
      },
      {
        name: "Chicken Malayi Tikka Kebab",
        price: 290,
        desc: "Rich cream and white pepper marinated skewered chicken charred to perfection."
      },
      {
        name: "Chicken Garlic Kebab",
        price: 290,
        desc: "Aromatic chicken chunks loaded with crushed garlic, yogurt, and warm tandoor smoke."
      },
      {
        name: "Chicken Gandari Kebab",
        price: 295,
        desc: "Juicy boneless chicken breast strips marinated in regional spices and slow-smoked."
      },
      {
        name: "Chicken Kalmi Kebab",
        price: 310,
        desc: "Richly spiced, bone-in chicken leg drumsticks roasted in the tandoor."
      },
      {
        name: "Chicken Achari Kebab",
        price: 270,
        desc: "Tangy and spicy chicken pieces flavored with pickling spices and mustard oil."
      },
      {
        name: "Chicken Lollipop (6 pc)",
        price: 350,
        desc: "Crispy fried chicken wings tossed in a tangy, garlic-chilli Indo-Chinese glaze."
      },
      {
        name: "Paneer Pakoda",
        price: 180,
        desc: "Spiced batter-coated paneer chunks deep-fried to a golden crisp."
      },
      {
        name: "Honey Potato",
        price: 160,
        desc: "Crispy potato fingers tossed in a sweet and spicy honey-chilli glaze."
      }
    ]
  },
  {
    id: "mains",
    title: "Indian Curries & Dal",
    blurb: "Rich, aromatic tomato and onion-based gravies cooked slowly in traditional copper and iron vessels.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtDwnsO_ZCpGrL-qEBRiMZG-fKZzvRx58SX_lLwP-SmqwqrKyA6LyMn4IiWhOqRcW1Dwc2OKC37NDQ_bBL63zaoiLD8qqc9ufsZPaJjyKogfvkMY6cYbhuaz2INTyuWib_nJJ4QgUznDuu4hOqKR0Qj_BxVEPNKsoGdKSSfih3Jk8THWOm4BX-F7ZVKMaK7YrBlreWLJdN3Zi54VUdqMLlLPFL0pQiM-Rc-ob-juKgf6QsX-LjObXVNNbrdDBWGZzPzgH0VOj2MsHF",
    items: [
      {
        name: "Butter Paneer",
        price: 270,
        desc: "Soft paneer cubes simmered in a velvety sweet-tangy tomato butter gravy."
      },
      {
        name: "Paneer Do Pyaza",
        price: 280,
        desc: "A rich North Indian curry cooked with tender paneer and double the onions."
      },
      {
        name: "Kadhai Paneer",
        price: 280,
        desc: "Paneer stir-fried with bell peppers, onions, and freshly ground kadhai masala."
      },
      {
        name: "Paneer Punjabi",
        price: 290,
        desc: "Spicy orange gravy with fresh paneer and crushed green chillies."
      },
      {
        name: "Paneer Tikka Masala",
        price: 310,
        desc: "Tandoor-charred paneer tikka tossed in a spicy, chunky onion-tomato curry."
      },
      {
        name: "Veg Kolhapuri",
        price: 220,
        desc: "A fiery mix vegetable curry flavored with dry red chillies and grated coconut."
      },
      {
        name: "Mix Veg",
        price: 220,
        desc: "Fresh seasonal vegetables sautéed together with mild spices and gravy."
      },
      {
        name: "Mushroom Butter Masala",
        price: 260,
        desc: "Button mushrooms simmered in a smooth tomato-cashew curry with butter."
      },
      {
        name: "Mushroom Do Pyaza",
        price: 260,
        desc: "Button mushrooms cooked with sautéed onion bulbs and warm spices."
      },
      {
        name: "Egg Curry",
        price: 150,
        desc: "Boiled eggs cooked in a homestyle onion-tomato gravy with fresh herbs."
      },
      {
        name: "Egg Masala",
        price: 160,
        desc: "Seared boiled eggs tossed in a thick, semi-dry aromatic masala mix."
      },
      {
        name: "Chicken Curry",
        price: 320,
        desc: "A rustic, homestyle curry of bone-in chicken cooked in whole spices."
      },
      {
        name: "Chicken Masala",
        price: 340,
        desc: "Tender chicken simmered slowly in a thick, rich spiced gravy."
      },
      {
        name: "Chicken Kadhai",
        price: 360,
        desc: "Wok-cooked chicken with chunky capsicum, onions, and freshly crushed spices."
      },
      {
        name: "Chicken Dehati",
        price: 360,
        desc: "Patna's local country-style chicken curry, slow-cooked in iron vessels with whole spices."
      },
      {
        name: "Chicken Butter Curry (Half / Full)",
        price: 380,
        desc: "Shredded tandoori chicken in a butter-rich tomato cream. Full is ₹650."
      },
      {
        name: "Chicken Do Pyaza",
        price: 370,
        desc: "Chicken cooked in a rich onion gravy with fried and chopped onions."
      },
      {
        name: "Chicken Korma",
        price: 370,
        desc: "A decadent royal curry with chicken cooked in a rich cashew and poppy seed paste."
      },
      {
        name: "Chicken Handi Tikka",
        price: 370,
        desc: "Boneless chicken tikka pieces cooked in a traditional clay handi with rich gravy."
      },
      {
        name: "Chicken Tikka Butter Masala",
        price: 390,
        desc: "Smoked boneless chicken tikka simmered in a luxurious butter-rich tomato gravy."
      },
      {
        name: "Dal Fry",
        price: 120,
        desc: "Yellow split lentils boiled and tempered with cumin seeds, onions, and garlic."
      },
      {
        name: "Dal Tadka",
        price: 140,
        desc: "Yellow lentils double-tempered with red chillies, garlic, and hot ghee."
      },
      {
        name: "Dal Makhni",
        price: 170,
        desc: "Creamy black lentils slow-simmered overnight with butter and tomatoes."
      }
    ]
  },
  {
    id: "chinese",
    title: "Chinese Wok & Fast Food",
    blurb: "Wok stir-fried springy noodles, fried rice, and Indo-Chinese gravies cooked on roaring hot flames.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBy-0mCYM4R7DKBOlKWP5d0neIdS-EIOYlOhghhqM1RBuwuPJvc94YnlNTizIYkgxQtyEYUQUmB9qJ8Ck-x4hLtUKNORtez44XZr5a6A_0RG7Rwnhqp6P4HfHrrQzgAqpv6MoDl_fuoMNNG6YEi73TGTOCawqJe8CFcmszGKDhgjsqYsAjkpjDgwTLt3jtBFsrDL0M7IMfTSGIFyO1roD85W5owlKwaN07iF_eW6QhIxHlsTeiujvMDJwDelPbhwiVj_-RYAzYfDW_3",
    items: [
      {
        name: "Veg Noodles",
        price: 150,
        desc: "Stir-fried noodles tossed with cabbage, carrots, and light soy."
      },
      {
        name: "Paneer Noodles",
        price: 210,
        desc: "Wok stir-fried noodles packed with fresh paneer cubes and veggies."
      },
      {
        name: "Mushroom Noodles",
        price: 220,
        desc: "Flavorful noodles tossed with pan-fried button mushrooms and garlic."
      },
      {
        name: "Schezwan Veg Noodles",
        price: 170,
        desc: "Noodles stir-fried in a fiery, spicy house-crafted Schezwan sauce."
      },
      {
        name: "Veg Hakka Noodles",
        price: 160,
        desc: "Classic non-spicy Indo-Chinese noodles cooked on a blazing wok."
      },
      {
        name: "Chilli Garlic Noodles",
        price: 170,
        desc: "Springy noodles infused with lots of burnt garlic and dry red chillies."
      },
      {
        name: "Veg Singapori Noodles",
        price: 185,
        desc: "Yellow curry-powder seasoned stir-fried noodles with crisp cabbage."
      },
      {
        name: "Mix Veg Noodles",
        price: 210,
        desc: "Loaded wok noodles featuring vegetables, mushrooms, and paneer."
      },
      {
        name: "Veg Fried Rice",
        price: 160,
        desc: "Long-grain rice stir-fried with chopped vegetables, spring onions, and soy."
      },
      {
        name: "Paneer Fried Rice",
        price: 190,
        desc: "Wok-fried rice seasoned and tossed with golden paneer cubes."
      },
      {
        name: "Schezwan Fried Rice",
        price: 175,
        desc: "Rice fried with whole red chillies and bold Schezwan spices."
      },
      {
        name: "Veg Manchurian",
        price: 210,
        desc: "Deep-fried mix vegetable balls in a thick, savory ginger-garlic soy gravy."
      },
      {
        name: "Paneer Chilli",
        price: 240,
        desc: "Fried cottage cheese blocks tossed in a glossy soy-chilli gravy."
      },
      {
        name: "Mushroom Chilli",
        price: 250,
        desc: "Crisp button mushrooms tossed with green chillies, onions, and capsicum."
      },
      {
        name: "Egg Noodles",
        price: 200,
        desc: "Wok stir-fried noodles with scrambled eggs and shredded vegetables."
      },
      {
        name: "Chicken Noodles",
        price: 220,
        desc: "Wok noodles loaded with tender chicken pieces, egg shreds, and soy."
      },
      {
        name: "Schezwan Chicken Noodles",
        price: 230,
        desc: "Spicy stir-fried noodles with tender chicken in Schezwan pepper sauce."
      },
      {
        name: "Chicken Chilli Garlic Noodles",
        price: 240,
        desc: "Noodles with chicken pieces, dry red chillies, and aromatic roasted garlic."
      },
      {
        name: "Chicken Singapori Noodles",
        price: 245,
        desc: "Mild curry powder infused noodles stir-fried with chicken and peppers."
      },
      {
        name: "Chicken Mix Noodles",
        price: 260,
        desc: "Wok noodles tossed with chicken, scrambled egg, and assorted vegetables."
      },
      {
        name: "Egg Fried Rice",
        price: 200,
        desc: "Fragrant rice stir-fried with scrambled eggs, scallions, and soy."
      }
    ]
  },
  {
    id: "breads",
    title: "Rice & Tandoori Breads",
    blurb: "Soft leavened tandoor flatbreads, flaky parathas, and fragrant long-grain steamed Basmati rice.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0hgGEJmryqd5Eg3zXod2pmJ4H7ZMSn3vHntd85vibsmbDLvpyzoaBjVHXBrdz0peao6v-Ns26-bKI_s2YEjYyvM-I4keSIwPpIwvbooBwRenvuprST-YjXpxDWzxmygqPyZWVccaPunxZFbG5v5KuydTo15u9Um46eTpb_vcebfgLz3ZBDeTYguwMrDmlginre6aEnVneJPISdT_UPJEXxjaIKfuA46XRJOf4MRkG-hPvwIneiQaCF19t2mKLVE3U9SRKesJrESfl",
    items: [
      {
        name: "Plain Rice",
        price: 110,
        desc: "Steamed high-quality long-grain Basmati rice, soft and fluffy."
      },
      {
        name: "Jeera Rice",
        price: 120,
        desc: "Aromatic Basmati rice tempered with toasted cumin seeds and ghee."
      },
      {
        name: "Veg Pulao",
        price: 180,
        desc: "Saffron-scented Basmati rice cooked with mixed vegetables and ghee."
      },
      {
        name: "Tandoori Roti",
        price: 20,
        desc: "Classic whole wheat flour flatbread baked on the walls of a clay tandoor."
      },
      {
        name: "Butter Roti",
        price: 25,
        desc: "Whole wheat flatbread fresh from the tandoor, brushed with premium butter."
      },
      {
        name: "Plain Naan",
        price: 50,
        desc: "Soft, leavened white flour bread baked inside the hot tandoor."
      },
      {
        name: "Butter Naan",
        price: 55,
        desc: "Traditional soft Naan bread glazed with melted butter."
      },
      {
        name: "Cheese Naan",
        price: 80,
        desc: "Soft leavened bread stuffed with melted, bubbly cheese."
      },
      {
        name: "Cheese Garlic Naan",
        price: 80,
        desc: "Leavened flatbread stuffed with cheese and topped with minced roasted garlic."
      },
      {
        name: "Plain Lachha Paratha",
        price: 45,
        desc: "Multi-layered flaky whole wheat bread baked to a crispy gold finish."
      }
    ]
  },
  {
    id: "drinks",
    title: "Thick Shakes & Mocktails",
    blurb: "Decadent cream-blended milkshakes, sparkling citrus coolers, and cold brews to beat the heat.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAc5jTtW1eNRpdfRd40zM83nBQrR2LIi-rXBzFVfgg_eV0cbo1HCuxh6OMv4K6sk00YmwKyVbHWjR5zsn0cSZQNePzLSQSmP0q5McWgRJKQO2jno92Nz1pL7Mr2KuRvKp2rquQGNAwIktWbprg9j0kXOr0WbqC0OZbtFqwMVFXIViYp_tcgYe9gesA387hTrmBe0Y3Wc7EQOq7xz-IlAqD1NI6OSqKfz8MvRQtKF-OG924xEz4GFGb16eOKPH01DIoWbiq8c4sGxKa_",
    items: [
      {
        name: "Vanilla Shake",
        price: 120,
        desc: "Thick shake crafted with premium vanilla bean ice cream."
      },
      {
        name: "Chocolate Shake",
        price: 150,
        desc: "Rich milkshake blended with sweet milk chocolate and cocoa."
      },
      {
        name: "Butter Scotch Shake",
        price: 150,
        desc: "Creamy shake loaded with crunch butterscotch butter granules."
      },
      {
        name: "Cafe Frappe",
        price: 170,
        desc: "Classic cold blended double espresso and milk shake served chilled."
      },
      {
        name: "Oreo Shake",
        price: 180,
        desc: "Velvety shake blended with whole double-cream Oreo cookies."
      },
      {
        name: "Kit Kat Shake",
        price: 210,
        desc: "Chilled shake blended with crispy KitKat chocolate wafers."
      },
      {
        name: "Cold Brew Shake",
        price: 160,
        desc: "Smooth shake blended with overnight-steeped cold brew coffee."
      },
      {
        name: "KitKat Oreo Shake",
        price: 210,
        desc: "The ultimate loaded shake combining Oreo chunks and KitKat wafer bits."
      },
      {
        name: "Shake Shake",
        price: 230,
        desc: "A signature extra-thick, decadent loaded milkshake blend."
      },
      {
        name: "Strawberry Shake",
        price: 150,
        desc: "Creamy shake blended with sweet strawberry puree."
      },
      {
        name: "Mango Shake",
        price: 150,
        desc: "Rich thick shake made with Alphonso mango pulp."
      },
      {
        name: "Pine Apple Shake",
        price: 150,
        desc: "Sweet and refreshing pineapple thick shake."
      },
      {
        name: "Black Current Shake",
        price: 150,
        desc: "Creamy shake flavored with sweet blackcurrant berries."
      },
      {
        name: "Freshness Strawberry",
        price: 110,
        desc: "Fizzy strawberry mocktail cooler with lime juice and fresh mint."
      },
      {
        name: "Freshness Melon Lemonade",
        price: 120,
        desc: "Sweet melon syrup cooler blended with fresh lime juice and lemonade."
      },
      {
        name: "Freshness Green Apple",
        price: 125,
        desc: "Green apple flavored mocktail cooler topped with soda."
      },
      {
        name: "Freshness Virgin Mojito",
        price: 110,
        desc: "Classic mint-lime muddled cooler topped with sparkling soda."
      },
      {
        name: "Red Bull Energy Drink",
        price: 150,
        desc: "Energy canned drink canned serving."
      },
      {
        name: "Monster Energy Drink",
        price: 150,
        desc: "High-octane energy booster canned serving."
      }
    ]
  },
  {
    id: "soups",
    title: "Soups",
    blurb: "Hot, steaming broths infused with fresh coriander, ginger, garlic, and hot spices.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_uKty5bDy42lvkqzWp__p7XL2ixr_bkxYCRSAtIQ_Saue2NLUqtXZQdyG8iq-Rk4VMH755OhMpuD4XM30ANo9zp-L9OCLgY2IgFf12OY9PfYjug55sCPXL6-Iw7a9C9h5AgvExJU_Q3SQsuOO99gXGiEWH66X8I0zrWJ4uOmIaycmAsWuvS31hFv4hrGUfLYboIBD3ZWQ0NCv2SHaZTLGk0bZFoFNvLvHbNL4ymzrMKE7s2uG4lIaz4nwGqAXrFwRY6UMRg5J2vn7",
    items: [
      {
        name: "Veg Manchow Soup",
        price: 100,
        desc: "A spicy, thick Indo-Chinese soup loaded with vegetables and topped with crispy fried noodles."
      },
      {
        name: "Tomato Soup",
        price: 90,
        desc: "A rich, creamy, and mildly sweet soup made from fresh ripe tomatoes."
      },
      {
        name: "Hot & Sour Soup",
        price: 100,
        desc: "A tangy and fiery soup packed with mushrooms, tofu, vegetables, and vinegar."
      },
      {
        name: "Chicken Manchow Soup",
        price: 120,
        desc: "A robust egg-drop and chicken broth loaded with veggies and crunchy fried noodles."
      },
      {
        name: "Chicken Hot & Sour Soup",
        price: 120,
        desc: "A classic spicy and tangy chicken soup loaded with chicken shreds, mushrooms, and egg."
      }
    ]
  }
];

export const GALLERY = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBj867pinbgB81IwCacmVNgUjDspzaQhKECCHqtB_hFeHiaaor0dHgNEO8AUB3c9sIpMBvMoH0a134zwTWFoCmIT-v04bgVBwG9pzltspKMSp3-W_WZ0rxig66xMsw4ljSFC2IXVrR8zx7gEy225scWI3iPzByMfY5ELrSiB-ggAK1hI1ywKIfxW6C13L-IW8glGPdMAyMTWXxwLYFji_yapjtUqyoFMVVk6UwUr2hi6-ORgzGNZq8Xj6cAy0oUE6oFc4iZboubouag",
    alt: "Smoked Amber Mocktail"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCjzRrwp7uZOb1fRo_H9oFkHYIUYPovDD2-gD1KciX58nGCEAqBzvVd2jLxSlnZbUKkrhdnC6R5EHRWAV2riyg5ql0QT9u4s4vE9ePUz2EnO-4jHHpt4RmBkxc-ZXGjIstEPO1x8VANkRMh7jrkyySbxg2kf8gfmT09adP71x4u4mqts7uoE0Fy0RwLuv4rc7siRsf8hiB8koCnj9sDsQ9LFHBy16-ZEorOHFvkZvYyM-PDyeHCt4Bw8GcuyD_VkEFrDObjczrFA1T",
    alt: "Charcoal Grilled Steaks"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxmu4rdWCFBaKYaayP-O_qfl5Iq8jp3elIAFAfSEktkf4Mtn60lftJrCrXKe9cEGfaY6Rew-2xExyDuI2dB9vOeAQVtzfX7yx1xGtsdPQC_E9F7gktQcJnnK9csKFLnGQWo-R21Njqghc9_PSs5Fcvix253_SrTQ-xG9Zcitj7iRgqowdsVWEHYMTGKpPipwYvgJYhYshDqaE2v3wFR39FEhB41fsfumKayYsvHp_87VMQ9DiG2EHz8Jed00qcPSgXWm-mkutVOxih",
    alt: "Intimate Seating"
  },
  {
    src: "https://media.fastdl.app/get?__sig=pEPPcKcmwJ6ORaZkrsXbvw&__expires=1781007303&uri=https%3A%2F%2Fscontent-iad6-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F626481790_18138510547431338_5773389153350968865_n.jpg%3Fstp%3Ddst-jpg_e35_s640x640_sh2.08_tt6%26efg%3DeyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMDc5LnNkci5yZWd1bGFyX3Bob3RvLmMyIn0%26_nc_ht%3Dscontent-iad6-1.cdninstagram.com%26_nc_cat%3D102%26_nc_oc%3DQ6cZ2gHGyzreyWJr-XuFcnGnrqAtFVrHFV-wOtcGyi2nZbkUNHL0I_x4qt1vqOiLcaL9pdUye2Z5PxFN8HG44dUy9JQg%26_nc_ohc%3DuLTHIkOIl2QQ7kNvwF8qiYq%26_nc_gid%3DRkpkpbJn5wJ7Q_Nb_zJY2Q%26edm%3DAPU89FABAAAA%26ccb%3D7-5%26oh%3D00_Af8pSTbZF49ZkZA76gUY6WQ69qAd-WrsHHYrq8rTm_tqyw%26oe%3D6A2DCC98%26_nc_sid%3Dbc0c2c&filename=626481790_18138510547431338_5773389153350968865_n.jpg",
    alt: "Brownie Lover"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDosWjnuiSL4VZ5n0mBqETyNjUwM2wLNDmXv3TxpaaCkadpHdISgHxCllvQ2CTl3yviZj36LwNsEWcqkWyTyqDd-fv6dq1EWzuHJSb0Yx5tM4BfrxWZ-XLHl0ZiihmawLUuSpqJLNpbyLOQJkMHmnfjWxsjmw7GypgSUnMwTzix--xNZi7NFRBtlR2yx1GTraMneo0c8PCc0lbGFBkk-kvtgrtTqZwAH4KXEeAUcvZiaSD-YnzbaJ9n1Ut7fHz3lDHxYIEhl2dzJ062",
    alt: "Exotic Mixology"
  },
  {
    src: "https://media.fastdl.app/get?__sig=ZKB2xmLOpZ9Gegqc-IFDow&__expires=1781007303&uri=https%3A%2F%2Fscontent-iad3-2.cdninstagram.com%2Fv%2Ft51.82787-15%2F625937520_18053673938448521_3537998430055540615_n.jpg%3Fstp%3Ddst-jpg_e35_s640x640_sh2.08_tt6%26efg%3DeyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMDgwLnNkci5yZWd1bGFyX3Bob3RvLmMyIn0%26_nc_ht%3Dscontent-iad3-2.cdninstagram.com%26_nc_cat%3D105%26_nc_oc%3DQ6cZ2gHGyzreyWJr-XuFcnGnrqAtFVrHFV-wOtcGyi2nZbkUNHL0I_x4qt1vqOiLcaL9pdUye2Z5PxFN8HG44dUy9JQg%26_nc_ohc%3DNzgNCHtW8jIQ7kNvwHnFj1F%26_nc_gid%3DRkpkpbJn5wJ7Q_Nb_zJY2Q%26edm%3DAPU89FABAAAA%26ccb%3D7-5%26oh%3D00_Af-AAeVBW89Q6fOEJuZVMvF9_jN2B9lazdEOqyr3vYDF7w%26oe%3D6A2DE778%26_nc_sid%3Dbc0c2c&filename=625937520_18053673938448521_3537998430055540615_n.jpg",
    alt: "Resturant"
  }
];
