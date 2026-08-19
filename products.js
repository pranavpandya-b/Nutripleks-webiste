/* ==========================================================================
   PRODUCT DATA
   ========================================================================== */
const PRODUCTS = [{"id": "npk-004247", "cat": "macro", "name": "00:42:47", "tag": "+2.8% Fe &middot; Nitrogen-free", "desc": "A nitrogen-free, high-phosphorus and high-potassium formulation built for the reproductive and final ripening stages. Drives aggressive root extension, triggers profuse flowering, and significantly enhances fruit size, weight and colour development, while boosting brix levels and strengthening fruit rinds for a longer shelf life.", "pack": "1 kg & 2.5 kg bags", "crops": "Grapes, Pomegranate, Tomato, Citrus, Watermelon, Apple"}, {"id": "npk-055517", "cat": "macro", "name": "05:55:17", "tag": "+Zinc &amp; Boron &middot; Bud Initiation", "desc": "An advanced booster grade delivering a massive spike of bioavailable phosphorus backed by supportive potassium. Applied just before the generative phase, it sparks explosive flower-bud initiation, maximises pollination success, and builds the nutritional foundation to prevent premature flower and fruit drop.", "pack": "1 kg & 2.5 kg bags", "crops": "Pomegranate, Grapes, Mango, Citrus, Tomato, Cotton, Roses, Marigold, Jasmine"}, {"id": "npk-105410", "cat": "macro", "name": "10:54:10", "tag": "+Zinc &middot; Root Starter", "desc": "An ultra-high phosphorus starter grade built to supercharge early root architecture and seedling establishment. The heavy phosphate load fuels ATP production for rapid transplant recovery, dense lateral root branching, and early, uniform flower-bud differentiation.", "pack": "1 kg & 2.5 kg bags", "crops": "Transplanted Tomato, Chili, Onion, Tur, Green Gram, Early Cotton, Paddy Nursery"}, {"id": "npk-144800", "cat": "macro", "name": "14:48:00", "tag": "+Magnesium &middot; Vascular Builder", "desc": "A specialised nitrogen-phosphorus complex engineered to build a powerful vascular frame and deep root network without potassium. Delivers a concentrated shot of structural energy to young crops through the vegetative-to-flowering transition.", "pack": "1 kg & 2.5 kg bags", "crops": "Soybean, Maize, Cotton, Groundnut, Early Sugarcane, Wheat"}, {"id": "npk-301010", "cat": "macro", "name": "30:10:10", "tag": "+Zinc &middot; Canopy Builder", "desc": "A high-nitrogen formula engineered for rapid canopy establishment and early-stage growth. Drives intensive chlorophyll synthesis for lush green foliage, faster leaf emergence, and robust structural branching &mdash; ideal for overcoming early-season stunting.", "pack": "1 kg & 2.5 kg bags", "crops": "Sugarcane, Tea, Spinach, Cabbage, Maize, Young Orchards"}, {"id": "npk-003365", "cat": "macro", "name": "00:33:65", "tag": "+Copper &amp; Zinc &middot; Ripening", "desc": "A massive potassium load with zero nitrogen, engineered exclusively for the final stages of crop maturity. Regulates osmotic pressure, enhances drought resistance, and maximises starch and sugar accumulation for uniform ripening and vibrant skin colour.", "pack": "1 kg & 2.5 kg bags", "crops": "Potato, Onion, Garlic, Turmeric, Ginger, Banana, Grapes, Cotton"}, {"id": "super-cal", "cat": "micro", "name": "Super Cal", "tag": "Calcium 11%", "desc": "A high-quality Calcium 11% formulation that strengthens plant cell walls, promotes healthy root development, and improves flower and fruit retention. Highly effective against blossom end rot, tip burn and fruit cracking, while improving stress tolerance in adverse conditions.", "pack": "250 ml, 500 ml & 1 L", "crops": "All fruits, vegetables, cereals, oilseeds, pulses, horticultural &amp; plantation crops"}, {"id": "dr-boron", "cat": "micro", "name": "Dr. Boron", "tag": "Liquid Boron 10%", "desc": "A premium 10% liquid bio-nutritional formula engineered for rapid absorption and maximum crop safety. Boosts pollen viability and prevents flower drop, works in synergy with calcium to eliminate fruit cracking and hollow stems, and accelerates sugar transport to developing fruit.", "pack": "250 ml, 500 ml & 1 L", "crops": "Vegetables, fruits, oilseeds &amp; plantation crops"}, {"id": "god-of-zinc", "cat": "micro", "name": "God of Zinc", "tag": "Zinc Oxide 39.5% SC", "desc": "An ultra-concentrated 39.5% SC liquid zinc oxide formulation that drives maximum chlorophyll synthesis, accelerates enzyme activation, and supercharges auxin production to eliminate stunted growth and interveinal chlorosis, with rapid absorption through foliage and roots.", "pack": "250 ml, 500 ml & 1 L", "crops": "Vegetables, fruits, oilseeds &amp; plantation crops"}, {"id": "nutri-combi-plus", "cat": "micro", "name": "Nutri Combi Plus", "tag": "Chelated Zn &middot; Fe &middot; Mn &middot; Cu &middot; B", "desc": "A 100% chelated mixture of Zinc, Ferrous, Manganese, Copper and Boron that corrects micronutrient deficiency and boosts plant growth. The chelated form gives quick availability even in alkaline or high-pH soils &mdash; suited to drip fertigation and foliar spray alike.", "pack": "100 g, 250 g, 500 g & 1 kg", "crops": "Grapes, Pomegranate, Brinjal, Turmeric, Garlic, Banana, Cotton, Tomato, Onion, Potato &amp; more"}, {"id": "nutri-zinc-12", "cat": "micro", "name": "Nutri Zinc 12% EDTA", "tag": "Chelated Zinc 12%", "desc": "A water-soluble, chelated Zn 12% EDTA formulation for faster plant uptake. Fulfils zinc deficiency for stronger growth, better root development, increased disease resistance and higher yield.", "pack": "100 g, 250 g, 500 g & 1 kg", "crops": "Grape, Pomegranate, Banana, Citrus, Chilli, Tomato, Onion, Brinjal, Cotton, Maize, Wheat"}, {"id": "nutri-boron-20", "cat": "micro", "name": "Nutri Boron 20%", "tag": "DSTB Boron 20%", "desc": "Di Sodium Tetra Borate Penta Hydrate supplying 20% boron for cell wall formation, pollen germination, seed and fruit set, sugar transport, root and shoot growth, and calcium uptake and use.", "pack": "100 g, 250 g, 500 g & 1 kg", "crops": "Grapes, Pomegranate, Mango, Citrus, Tomato, Chilli, Cotton, Sugarcane, Sunflower, Wheat, Gram, Soyabean"}, {"id": "nutri-ferrous-6-eddha", "cat": "micro", "name": "Nutri Ferrous 6% EDDHA", "tag": "Chelated Iron 6% EDDHA", "desc": "A high-efficiency chelated iron with super penetration and solubility in water. Micro-granules dissolve speedily and are carried throughout the plant for a quick, long-lasting solution to iron deficiency.", "pack": "100 g, 250 g, 500 g & 1 kg", "crops": "Ginger, Turmeric, Chilli, Tomato, Brinjal, Onion, Grape, Pomegranate, Citrus, Banana, Mango, Sugarcane"}, {"id": "nutri-ferrous-12-edta", "cat": "micro", "name": "Nutri Ferrous 12% EDTA", "tag": "Chelated Iron 12% EDTA", "desc": "A soluble Fe-EDTA, minimum 12% iron, 100% water soluble. Helps prevent iron deficiency, boosts metabolic processes, improves stress and disease tolerance, and increases fruit and flower production.", "pack": "100 g, 250 g, 500 g & 1 kg", "crops": "Mango, Papaya, Citrus, Guava, Grape, Pomegranate, Tomato, Chilli, Ginger, Turmeric, Sugarcane, Cotton"}, {"id": "poornabrahma", "cat": "micro", "name": "Poornabrahma", "tag": "Zn5 &middot; Cu0.5 &middot; Fe2 &middot; Mn1 &middot; B1 &mdash; Grade 1", "desc": "A well-balanced multi-micronutrient formulation for all horticultural and agricultural crops. Recommended at 2 litres per 0.4 ha per fortnight, with 2&ndash;3 applications during the fruit development stage or active growth period.", "pack": "5 litre", "crops": "Vegetables, cotton, fruits, pulses &amp; more"}, {"id": "nutri-amrut", "cat": "micro", "name": "Nutri Amrut", "tag": "Multi-Micronutrient Mix &mdash; Grade 2", "desc": "A research-based, chelated technological mixture of micronutrients in liquid form, used to recover from and prevent micronutrient deficiencies. Supports vegetative and reproductive phases, boosts photosynthetic activity and disease resistance, and aids bud formation and fruit development.", "pack": "5 litre", "crops": "Vegetables, cotton, fruits, pulses &amp; more"}, {"id": "chipkoo", "cat": "bio", "name": "Chipkoo", "tag": "Silicone Super Spreader", "desc": "A unique, new-generation silicone-based super spreader, sticker and activator. Non-ionic and compatible with a wide range of agrochemicals, it spreads quickly into inaccessible spots, improves coverage and retention, and resists wash-off even after immediate rain.", "pack": "50 ml, 100 ml, 250 ml & 500 ml", "crops": "All crops; compatible with major agrochemicals"}, {"id": "humic-gold", "cat": "bio", "name": "Humic Gold", "tag": "Humic + Fulvic Acid", "desc": "A unique combination of Humic and Fulvic Acid that improves soil health, chelates and enhances nutrient availability, stimulates root development, boosts soil structure and water retention, and helps plants withstand drought and high-salt stress.", "pack": "500 ml & 1 litre", "crops": "Vegetables, cotton, fruits &amp; other crops"}, {"id": "chetak", "cat": "bio", "name": "Chetak", "tag": "Protein Hydrolysate Biostimulant", "desc": "A liquid protein-hydrolysate biostimulant supplying readily available amino acids and bioactive peptides. Improves growth, yield and stress tolerance, stimulates root development, and reduces flower and fruit drop while boosting overall plant immunity.", "pack": "500 ml & 1 litre", "crops": "Pulses, grams, vegetables, fruits &amp; more"}, {"id": "samrudhi", "cat": "bio", "name": "Samrudhi", "tag": "Protein Hydrolysate Biostimulant", "desc": "A liquid protein-hydrolysate biostimulant that enhances soil fertility, stimulates root development, and improves nutrient uptake. Boosts resistance to drought and salinity, reduces flower and fruit drop, and helps growth-retarded plants recover their full potential.", "pack": "500 ml & 1 litre", "crops": "Pulses, grams, vegetables, fruits &amp; more"}, {"id": "rakshak", "cat": "bio", "name": "Rakshak", "tag": "A. Vasica Leaf Extract", "desc": "A liquid biostimulant extracted from A. Vasica leaf, with antibacterial and nematocidal properties. Enhances growth, yield and photosynthetic rate, and can be used as an organic component for soil fertility and as a natural insecticide.", "pack": "100 ml, 250 ml & 500 ml", "crops": "Chilli, tomatoes, cotton, soyabean, maize"}, {"id": "nutri-909", "cat": "bio", "name": "Nutri 909", "tag": "A. Vasica Leaf Extract", "desc": "A liquid biostimulant derived from A. Vasica leaf with antibacterial and antifungal properties, promoting nutrient absorption and stronger, more resilient plants.", "pack": "100 ml, 250 ml, 500 ml & 1 litre", "crops": "Cotton, pulses, chilli, tomatoes &amp; vegetables"}, {"id": "nutri-k-plus", "cat": "bio", "name": "Nutri K+", "tag": "Readily-Available Potassium", "desc": "A liquid potassium source for foliar spray or drip fertigation. Supports water and sugar transport, stronger flowers and seeds, improved fruit quality and sweetness, and better disease resistance. Suggested dose: 1&ndash;2 ml per litre of water.", "pack": "500 ml & 1 litre", "crops": "Fruit &amp; vegetable crops, turmeric, ginger, maize, soybean, groundnut, beans"}, {"id": "tarzen", "cat": "bio", "name": "Tarzen", "tag": "A. Vasica Leaf Extract", "desc": "A liquid biostimulant extracted from A. Vasica leaf that enhances growth, yield and photosynthetic rate while promoting stronger, healthier plants.", "pack": "500 ml & 1 litre", "crops": "Chilli, tomatoes, cotton, soyabean, maize, gram, fruits"}, {"id": "bio-909", "cat": "bio", "name": "Bio 909", "tag": "A. Vasica Leaf Extract", "desc": "A liquid biostimulant derived from A. Vasica leaf with antibacterial and antifungal properties, promoting nutrient absorption and stronger plant development.", "pack": "100 ml, 250 ml, 500 ml & 1 litre", "crops": "Cotton, pulses, chilli, tomatoes &amp; vegetables"}, {"id": "nutri-kadva", "cat": "bio", "name": "Nutri Kadva", "tag": "Insect Repellent &amp; Antifeedant", "desc": "A very strong insect repellent and antifeedant that deters feeding activity on sprayed plants, protecting crops from thrips, jassids, aphids, mealy bug, whitefly, mites and caterpillar. Not for use after fruit formation or before harvesting.", "pack": "500 ml & 1 litre", "crops": "All kinds of crops"}, {"id": "florigen-plus", "cat": "bio", "name": "Florigen +", "tag": "Flowering &amp; Fruit-Set Booster", "desc": "Supports healthy hormone growth and root development, encourages flowering and fruit bearing, helps make fertilizers more available to the crop, enlarges fruit size, and increases leaf chlorophyll so the crop stays green and healthy.", "pack": "100 ml, 250 ml & 500 ml", "crops": "Soyabean, Chilli, Cotton, Toor, Gram, Mustard, Tea, Maize, Tomato, Okra, Brinjal, Ginger, Turmeric"}, {"id": "shooter", "cat": "bio", "name": "Shooter", "tag": "A. Vasica Leaf Extract", "desc": "A liquid biostimulant extracted from A. Vasica leaf that enhances growth, yield and photosynthetic rate while promoting stronger, more resilient plants.", "pack": "25 ml, 50 ml, 100 ml & 250 ml", "crops": "Chilli, tomatoes, cotton, soyabean, maize, gram, fruits"}, {"id": "sniper", "cat": "bio", "name": "Sniper", "tag": "A. Vasica Leaf Extract", "desc": "A liquid biostimulant derived from A. Vasica leaf, enhancing growth, yield and photosynthetic activity for stronger, more productive plants.", "pack": "25 ml, 50 ml, 100 ml & 250 ml", "crops": "Chilli, tomatoes, cotton, soyabean, maize, gram, fruits"}, {"id": "aavishkar", "cat": "bio", "name": "Aavishkar", "tag": "Amino Acid Biostimulant", "desc": "An amino-acid mixture of organic compounds that increases flowering and productivity, raises chlorophyll concentration for better photosynthesis, increases enzyme activity, and promotes absorption of soil nutrients for stronger plants.", "pack": "25 ml, 50 ml & 100 ml", "crops": "Fruits, vegetables, cotton, maize, ginger, gram, turmeric, chilli, tomatoes"}, {"id": "nutri-98", "cat": "bio", "name": "Nutri 98", "tag": "Leonardite Humic Acid", "desc": "A unique preparation derived from naturally occurring Leonardite Humic Acid, rapidly absorbed as a fast-release nutritional organic activator. Best applied at critical stages &mdash; plantule establishment, pre-flowering, fruit setting and climate stress.", "pack": "100 g, 250 g, 500 g & 1 kg", "crops": "Cotton, soyabean, gram, potato, wheat, banana, grape &amp; all vegetables"}, {"id": "suraksha", "cat": "bio", "name": "Suraksha", "tag": "Spirulina 10%", "desc": "An eco-friendly bio-stimulant channelling the nutritional power of blue-green algae. Rich in plant-derived proteins, amino acids, vitamins and phytohormones, it accelerates chlorophyll synthesis and shields high-value crops against drought, heat and salinity.", "pack": "250 ml, 500 ml & 1 L", "crops": "Tomato, Chili, Onion, Grapes, Pomegranate, Citrus, Soybean, Chana, Cotton, Sugarcane"}, {"id": "nutrivita-gold", "cat": "bio", "name": "Nutrivita Gold", "tag": "Seaweed Extract 20% (Ascophyllum)", "desc": "A 100% natural biostimulant with a concentrated 20% Ascophyllum nodosum seaweed extract, delivering over 60 natural nutrients, enzymes, amino acids and growth hormones directly to the plant's vascular system for faster cell division and robust root architecture.", "pack": "250 ml, 500 ml & 1 L", "crops": "Grapes, Pomegranate, Citrus, Mango, Potato, Cucumber, Paddy, Sugarcane, Floriculture"}];

const CATS = [
  ["macro", "Macronutrient Grades", "Water-soluble NPK formulas, numbered by ratio"], 
  ["micro", "Micronutrients & Calcium", "Straight and chelated micronutrients, calcium and multi-micronutrient mixes"], 
  ["bio", "Biostimulants & Specialty", "Botanical extracts, biostimulants, adjuvants and speciality aids"]
];

const IMAGES = {
  // Macronutrients
  "npk-004247": "images/npk-004247.jpg",
  "npk-055517": "images/npk-055517.jpg",
  "npk-105410": "images/npk-105410.jpg",
  "npk-144800": "images/npk-144800.jpg",
  "npk-301010": "images/npk-301010.jpg",
  "npk-003365": "images/npk-003365.jpg",

  // Micronutrients
  "super-cal": "images/super-cal.png",
  "dr-boron": "images/dr-boron.png",
  "god-of-zinc": "images/god-of-zinc.png",
  "nutri-combi-plus": "images/nutri-combi-plus.png",
  "nutri-zinc-12": "images/nutri-zinc-12.png",
  "nutri-boron-20": "images/nutri-boron-20.png",
  "nutri-ferrous-6-eddha": "images/nutri-ferrous-6-eddha.png",
  "nutri-ferrous-12-edta": "images/nutri-ferrous-12-edta.png",
  "poornabrahma": "images/poornabrahma.jpg",
  "nutri-amrut": "images/nutri-amrut.jpg",

  // Biostimulants & Specialty
  "chipkoo": "images/chipkoo.jpg",
  "humic-gold": "images/humic-gold.jpeg",
  "chetak": "images/chetak.jpeg",
  "samrudhi": "images/samrudhi.jpeg",
  "rakshak": "images/rakshak.png",
  "nutri-909": "images/nutri-909.jpg",
  "nutri-k-plus": "images/nutri-k-plus.png",
  "tarzen": "images/tarzen.png",
  "bio-909": "images/bio-909.jpeg",
  "nutri-kadva": "images/nutri-kadva.png",
  "florigen-plus": "images/florigen-plus.png",
  "shooter": "images/shooter.jpeg",
  "sniper": "images/sniper.jpeg",
  "aavishkar": "images/aavishkar.jpeg",
  "nutri-98": "images/nutri-98.jpeg",
  "suraksha": "images/suraksha.png",
  "nutrivita-gold": "images/nutrivita-gold.jpeg"
};

/* ==========================================================================
   DOM INJECTION & RENDERING
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const catNavContainer = document.getElementById('catnav');
  const catalogueContainer = document.getElementById('catalogue');

  // Only run if we are on the products page
  if (!catNavContainer || !catalogueContainer) return;

  // 1. Render Category Nav Pills & Product Count
  let catNavHTML = '';
  CATS.forEach((cat, index) => {
    const activeClass = index === 0 ? ' is-active' : '';
    catNavHTML += `<a href="#${cat[0]}" class="cat-pill${activeClass}" data-target="${cat[0]}">${cat[1]}</a>`;
  });
  catNavHTML += `<div class="cat-count">${PRODUCTS.length} Formulations</div>`;
  catNavContainer.innerHTML = catNavHTML;

  // 2. Render Catalogue Sections and Product Cards
  let catalogueHTML = '';
  CATS.forEach((cat, index) => {
    const catId = cat[0];
    const catTitle = cat[1];
    const catDesc = cat[2];
    
    // Filter products that belong to the current category
    const catProducts = PRODUCTS.filter(p => p.cat === catId);
    const indexStr = String(index + 1).padStart(2, '0');

    // Build the section header
    catalogueHTML += `
      <div class="cat-section" id="${catId}">
        <div class="cat-head">
          <div>
            <h2>${catTitle}</h2>
            <p>${catDesc}</p>
          </div>
          <div class="cat-index">${indexStr}</div>
        </div>
        <div class="grid">
    `;

    // Build the product cards for this section
    catProducts.forEach(p => {
      // Fallback image if not found in IMAGES dict
      const imgSrc = IMAGES[p.id] || `images/${p.id}.jpg`;
      //const shortCat = p.cat.toUpperCase();

      catalogueHTML += `
          <div class="card" tabindex="0">
            <div class="photo"><img src="${imgSrc}" alt="${p.name}"></div>
            <div class="tagchip">${p.tag}</div>
            <div class="name-strip">${p.name}</div>
            <div class="overlay">
              <div class="ov-tag">${p.tag}</div>
              <h3>${p.name}</h3>
              <p>${p.desc}</p>
              <div class="meta">
                <b>Pack:</b> ${p.pack}<br>
                <b>Crops:</b> ${p.crops}
              </div>
            </div>
          </div>
      `;
    });

    catalogueHTML += `</div></div>`; // Close grid and section
  });

  catalogueContainer.innerHTML = catalogueHTML;

  /* ==========================================================================
     INTERSECTION OBSERVER (Auto-highlight category pills on scroll)
     ========================================================================== */
  const pills = document.querySelectorAll('.cat-pill');
  const sections = document.querySelectorAll('.cat-section');

  // Manual click logic
  pills.forEach(pill => {
    pill.addEventListener('click', function(e) {
      pills.forEach(p => p.classList.remove('is-active'));
      this.classList.add('is-active');
    });
  });

  // Scroll observer logic
  const observerOptions = {
    rootMargin: '-20% 0px -75% 0px' // Triggers when section is comfortably in the viewport
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        // Remove active class from all
        pills.forEach(p => p.classList.remove('is-active'));
        // Add active class to corresponding pill
        const activePill = document.querySelector(`.cat-pill[href="#${id}"]`);
        if (activePill) activePill.classList.add('is-active');
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));
});