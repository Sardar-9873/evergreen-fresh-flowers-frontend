const productData = [
  // Fresh Flowers
  ["EGFF-001", "Baby's Breath(Gypsophila)", "Fresh Baby's Breath(Gypsophila) flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 700, "per stem", "/images/categories/fresh-flowers/fresh-flowers-11.jpeg"],
  ["EGFF-002", "Pakistani Pink Rose", "Fresh Pakistani Pink Rose flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 1400, "per dozen", "/images/categories/fresh-flowers/fresh-flowers-2.jpeg"],
  ["EGFF-003", "Blue Gladiolus", "Fresh Blue Gladiolus flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 1900, "per dozen", "/images/categories/fresh-flowers/fresh-flowers-3.jpeg"],
  ["EGFF-004", "Red Gladiolus", "Fresh Red Gladiolus flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 1900, "per dozen", "/images/categories/fresh-flowers/fresh-flowers-4.jpeg"],
  ["EGFF-005", "Pink Gladiolus", "Fresh Pink Gladiolus flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 1900, "per dozen", "/images/categories/fresh-flowers/fresh-flowers-6.jpeg"],
  ["EGFF-006", "White Gladiolus", "Fresh White Gladiolus flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 1900, "per dozen", "/images/categories/fresh-flowers/fresh-flowers-5.jpeg"],
  ["EGFF-007", "Red Imported Chrysanthemum", "Fresh Red Imported Chrysanthemum flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 800, "per stem", "/images/categories/fresh-flowers/fresh-flowers-9.jpeg"],
  ["EGFF-008", "Pink Imported Chrysanthemum", "Fresh Pink Imported Chrysanthemum flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 800, "per stem", "/images/categories/fresh-flowers/fresh-flowers-10.jpeg"],
  ["EGFF-009", "Yellow Imported Chrysanthemum", "Fresh Yellow Imported Chrysanthemum flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 800, "per stem", "/images/categories/fresh-flowers/fresh-flowers-8.jpeg"],
  ["EGFF-010", "White Imported Chrysanthemum", "Fresh White Imported Chrysanthemum flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 800, "per stem", "/images/categories/fresh-flowers/fresh-flowers-7.jpeg"],
  ["EGFF-011", "Sunflower", "Fresh Sunflower flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 600, "per flower", "/images/categories/fresh-flowers/fresh-flowers-1.jpeg"],
  ["EGFF-012", "Red Rose", "Fresh Red Rose flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 1000, "per dozen", "/images/categories/fresh-flowers/fresh-flowers-12.jpeg"],
  ["EGFF-013", "Tuberose(Rajnigandha)", "Fresh Tuberose(Rajnigandha) flowers, ideal for adding natural colour and beauty to bouquets, floral arrangements and thoughtful gifts.", "Fresh Flowers", "fresh-flowers", 800, "per dozen", "/images/categories/fresh-flowers/fresh-flowers-13.jpeg"],

  // Room Décor
  ["EGFF-014", "Room décor 1", "A beautiful floral room décor arrangement designed to bring a graceful, welcoming touch to your space and special celebrations.", "Room Décor", "room-decors", 30000, "per room", "/images/categories/room-decors/room-decor-1.jpeg"],
  ["EGFF-015", "Room décor 2", "A beautiful floral room décor arrangement designed to bring a graceful, welcoming touch to your space and special celebrations.", "Room Décor", "room-decors", 45000, "per room", "/images/categories/room-decors/room-decor-2.jpeg"],
  ["EGFF-016", "Room décor 3", "A beautiful floral room décor arrangement designed to bring a graceful, welcoming touch to your space and special celebrations.", "Room Décor", "room-decors", 30000, "per room", "/images/categories/room-decors/room-decor-3.jpeg"],
  ["EGFF-017", "Room décor 4", "A beautiful floral room décor arrangement designed to bring a graceful, welcoming touch to your space and special celebrations.", "Room Décor", "room-decors", 45000, "per room", "/images/categories/room-decors/room-decor-4.jpeg"],
  ["EGFF-018", "Room décor 5", "A beautiful floral room décor arrangement designed to bring a graceful, welcoming touch to your space and special celebrations.", "Room Décor", "room-decors", 27000, "per room", "/images/categories/room-decors/room-decor-5.jpeg"],
  ["EGFF-019", "Room décor 6", "A beautiful floral room décor arrangement designed to bring a graceful, welcoming touch to your space and special celebrations.", "Room Décor", "room-decors", 22000, "per room", "/images/categories/room-decors/room-decor-6.jpeg"],
  ["EGFF-020", "Room décor 7", "A beautiful floral room décor arrangement designed to bring a graceful, welcoming touch to your space and special celebrations.", "Room Décor", "room-decors", 30000, "per room", "/images/categories/room-decors/room-decor-7.jpeg"],

  // Flower Garlands
  ["EGFF-021", "Jasmine Garland", "A decorative floral garland featuring Jasmine, suitable for wedding ceremonies, celebrations and festive occasions.", "Flower Garlands", "flower-garlands", 5000, "per garland", "/images/categories/flower-garlands/flower-garlands-1.jpeg"],
  ["EGFF-022", "Mogra and Pink Chrysanthemum Garland", "A decorative floral garland featuring Mogra and Pink Chrysanthemum, suitable for wedding ceremonies, celebrations and festive occasions.", "Flower Garlands", "flower-garlands", 15000, "per garland", "/images/categories/flower-garlands/flower-garlands-2.jpeg"],
  ["EGFF-023", "Pure White Chrysanthemum + Baby's Breath Garland", "A decorative floral garland featuring Pure White Chrysanthemum + Baby's Breath, suitable for wedding ceremonies, celebrations and festive occasions.", "Flower Garlands", "flower-garlands", 27000, "per garland", "/images/categories/flower-garlands/flower-garlands-3.jpeg"],
  ["EGFF-024", "Red Rose + White Chrysanthemum Garland", "A decorative floral garland featuring Red Rose + White Chrysanthemum, suitable for wedding ceremonies, celebrations and festive occasions.", "Flower Garlands", "flower-garlands", 4500, "per garland", "/images/categories/flower-garlands/flower-garlands-4.jpeg"],
  ["EGFF-025", "Red Rose Groom Sehra", "A traditional red rose groom sehra, designed to complete the groom's wedding look with classic floral elegance.", "Flower Garlands", "flower-garlands", 3000, "per sehra", "/images/categories/flower-garlands/flower-garlands-5.jpeg"],

  // Car Décor
  ["EGFF-026", "Car décor 1", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 12000, "per car", "/images/categories/car-decors/car-decor-1.jpeg"],
  ["EGFF-027", "Car décor 2", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 6000, "per car", "/images/categories/car-decors/car-decor-2.jpeg"],
  ["EGFF-028", "Car décor 3", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 5500, "per car", "/images/categories/car-decors/car-decor-3.jpeg"],
  ["EGFF-029", "Car décor 4", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 14500, "per car", "/images/categories/car-decors/car-decor-4.jpeg"],
  ["EGFF-030", "Car décor 5", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 35000, "per car", "/images/categories/car-decors/car-decor-5.jpeg"],
  ["EGFF-031", "Car décor 6", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 5000, "per car", "/images/categories/car-decors/car-decor-6.jpeg"],
  ["EGFF-032", "Car décor 7", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 9500, "per car", "/images/categories/car-decors/car-decor-7.jpeg"],
  ["EGFF-033", "Car décor 8", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 13000, "per car", "/images/categories/car-decors/car-decor-8.jpeg"],
  ["EGFF-034", "Car décor 9", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 17500, "per car", "/images/categories/car-decors/car-decor-9.jpeg"],
  ["EGFF-035", "Car décor 10", "A decorative floral arrangement for your car, created to add an elegant finishing touch to wedding arrivals and special occasions.", "Car Décor", "car-decors", 20000, "per car", "/images/categories/car-decors/car-decor-10.jpeg"],

  // Floral Wristbands
  ["EGFF-036", "Pink Rose Wrist Corsage", "Pink Rose Wrist Corsage, a delicate floral wrist accessory that adds a graceful finishing touch to weddings and special celebrations.", "Floral Wristbands", "floral-wristbands", 7000, "per pair", "/images/categories/floral-wristbands/wristband-1.jpeg"],
  ["EGFF-037", "Pink Bridal Floral Jewellery Set", "Pink Bridal Floral Jewellery Set, a coordinated floral accessory set designed to complement bridal and celebratory looks.", "Floral Wristbands", "floral-wristbands", 5000, "per set", "/images/categories/floral-wristbands/wristband-2.jpeg"],

  // Bouquets
  ["EGFF-038", "Mixed Fresh Flower Bouquet", "A hand-arranged bouquet featuring Mixed Fresh Flower, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 3200, "per bouquet", "/images/categories/bouquets/bouqet-1.jpeg"],
  ["EGFF-039", "Gladiolus + Rose Mixed Bouquet", "A hand-arranged bouquet featuring Gladiolus + Rose Mixed, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 3200, "per bouquet", "/images/categories/bouquets/bouqet-2.jpeg"],
  ["EGFF-040", "Pink & White Chrysanthemum Bouquet", "A hand-arranged bouquet featuring Pink & White Chrysanthemum, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 5000, "per bouquet", "/images/categories/bouquets/bouqet-3.jpeg"],
  ["EGFF-041", "Yellow Rose + White Gladiolus Bouquet", "A hand-arranged bouquet featuring Yellow Rose + White Gladiolus, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 3000, "per bouquet", "/images/categories/bouquets/bouqet-4.jpeg"],
  ["EGFF-042", "Classic Red Rose Bouquet", "A hand-arranged bouquet featuring Classic Red Rose, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 5000, "per bouquet", "/images/categories/bouquets/bouqet-5.jpeg"],
  ["EGFF-043", "Press-On Nails Bouquet", "A hand-arranged bouquet featuring Press-On Nails, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 5500, "per bouquet", "/images/categories/bouquets/bouqet-6.jpeg"],
  ["EGFF-044", "Pink Rose + White Chrysanthemum Bouquet", "A hand-arranged bouquet featuring Pink Rose + White Chrysanthemum, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4500, "per bouquet", "/images/categories/bouquets/bouqet-7.jpeg"],
  ["EGFF-045", "Red Rose + White Chrysanthemum + Pink Gladiolus Bouquet", "A hand-arranged bouquet featuring Red Rose + White Chrysanthemum + Pink Gladiolus, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4500, "per bouquet", "/images/categories/bouquets/bouqet-8.jpeg"],
  ["EGFF-046", "White & Blue Chrysanthemum + White Gladiolus Bouquet", "A hand-arranged bouquet featuring White & Blue Chrysanthemum + White Gladiolus, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4000, "per bouquet", "/images/categories/bouquets/bouqet-9.jpeg"],
  ["EGFF-047", "Pink Gladiolus + Rose + Chrysanthemum Designer Bouquet", "A hand-arranged bouquet featuring Pink Gladiolus + Rose + Chrysanthemum Designer, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4500, "per bouquet", "/images/categories/bouquets/bouqet-10.jpeg"],
  ["EGFF-048", "Red Rose + White & Orange Chrysanthemum + White Gladiolus Bouquet", "A hand-arranged bouquet featuring Red Rose + White & Orange Chrysanthemum + White Gladiolus, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4500, "per bouquet", "/images/categories/bouquets/bouqet-11.jpeg"],
  ["EGFF-049", "Pink & White Chrysanthemum Bouquet", "A hand-arranged bouquet featuring Pink & White Chrysanthemum, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4000, "per bouquet", "/images/categories/bouquets/bouqet-12.jpeg"],
  ["EGFF-050", "Pink-Purple-White Mixed Designer Bouquet", "A hand-arranged bouquet featuring Pink-Purple-White Mixed Designer, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4000, "per bouquet", "/images/categories/bouquets/bouqet-13.jpeg"],
  ["EGFF-051", "6 Red Roses with Baby's Breath Bouquet", "A hand-arranged bouquet featuring 6 Red Roses with Baby's Breath, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 3500, "per bouquet", "/images/categories/bouquets/bouqet-14.jpeg"],
  ["EGFF-052", "Coral Carnation + White Chrysanthemum + Pink Gladiolus Bouquet", "A hand-arranged bouquet featuring Coral Carnation + White Chrysanthemum + Pink Gladiolus, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 3200, "per bouquet", "/images/categories/bouquets/bouqet-15.jpeg"],
  ["EGFF-053", "Pink Rose + Carnation + Purple Aster + White Chrysanthemum Bouquet", "A hand-arranged bouquet featuring Pink Rose + Carnation + Purple Aster + White Chrysanthemum, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4000, "per bouquet", "/images/categories/bouquets/bouqet-16.jpeg"],
  ["EGFF-054", "Pink Carnation + White Gladiolus + Purple Aster Bouquet", "A hand-arranged bouquet featuring Pink Carnation + White Gladiolus + Purple Aster, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 4000, "per bouquet", "/images/categories/bouquets/bouqet-17.jpeg"],
  ["EGFF-055", "Sunflower + Hot Pink Rose Bouquet", "A hand-arranged bouquet featuring Sunflower + Hot Pink Rose, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 6500, "per bouquet", "/images/categories/bouquets/bouqet-18.jpeg"],
  ["EGFF-056", "Red Rose + White Chrysanthemum Bouquet", "A hand-arranged bouquet featuring Red Rose + White Chrysanthemum, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 7500, "per bouquet", "/images/categories/bouquets/bouqet-19.jpeg"],
  ["EGFF-057", "Sunflower + White & Pink Chrysanthemum Bouquet", "A hand-arranged bouquet featuring Sunflower + White & Pink Chrysanthemum, created to bring colour and charm to gifting and special occasions.", "Bouquets", "bouquets", 5000, "per bouquet", "/images/categories/bouquets/bouqet-20.jpeg"],

  // Hand Baskets
  ["EGFF-058", "Red Rose + Tuberose Hand Basket", "A hand-arranged flower basket featuring Red Rose + Tuberose, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 2500, "per basket", "/images/categories/flower-baskets/flower-basket-1.jpeg"],
  ["EGFF-059", "Pink Amaryllis + White Chrysanthemum + Purple Aster Hand Basket", "A hand-arranged flower basket featuring Pink Amaryllis + White Chrysanthemum + Purple Aster, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 2500, "per basket", "/images/categories/flower-baskets/flower-basket-2.jpeg"],
  ["EGFF-060", "Peach Gladiolus + White Chrysanthemum + Pink Rose Hand Basket", "A hand-arranged flower basket featuring Peach Gladiolus + White Chrysanthemum + Pink Rose, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 3500, "per basket", "/images/categories/flower-baskets/flower-basket-3.jpeg"],
  ["EGFF-061", "Orange Gladiolus + Yellow Rose + White & Magenta Chrysanthemum Hand Basket", "A hand-arranged flower basket featuring Orange Gladiolus + Yellow Rose + White & Magenta Chrysanthemum, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 3500, "per basket", "/images/categories/flower-baskets/flower-basket-4.jpeg"],
  ["EGFF-062", "Red Rose + White Chrysanthemum + White Gladiolus Hand Basket", "A hand-arranged flower basket featuring Red Rose + White Chrysanthemum + White Gladiolus, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 2500, "per basket", "/images/categories/flower-baskets/flower-basket-5.jpeg"],
  ["EGFF-063", "Blue Gladiolus + White Gladiolus + White Daisy Table Basket", "A hand-arranged flower basket featuring Blue Gladiolus + White Gladiolus + White Daisy, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 1500, "per basket", "/images/categories/flower-baskets/flower-basket-6.jpeg"],
  ["EGFF-064", "Red Rose + White Chrysanthemum + Orange & Blue Gladiolus Stand Basket", "A hand-arranged flower basket featuring Red Rose + White Chrysanthemum + Orange & Blue Gladiolus, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 9000, "per basket", "/images/categories/flower-baskets/flower-basket-7.jpeg"],
  ["EGFF-065", "Red Rose + Magenta Chrysanthemum + White Gladiolus Table Basket", "A hand-arranged flower basket featuring Red Rose + Magenta Chrysanthemum + White Gladiolus, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 8500, "per basket", "/images/categories/flower-baskets/flower-basket-8.jpeg"],
  ["EGFF-066", "Pink Rose + White & Peach Gladiolus Table Basket", "A hand-arranged flower basket featuring Pink Rose + White & Peach Gladiolus, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 7000, "per basket", "/images/categories/flower-baskets/flower-basket-9.jpeg"],
  ["EGFF-067", "Red & White Rose Table Basket", "A hand-arranged flower basket featuring Red & White Rose, beautifully suited to gifting, table décor and special occasions.", "Hand Baskets", "flower-baskets", 12500, "per basket", "/images/categories/flower-baskets/flower-basket-10.jpeg"],

  // Flower Boxes
  ["EGFF-068", "Pink Rose + White Gladiolus + White Lily Flower Box", "A floral gift box featuring Pink Rose + White Gladiolus + White Lily, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 4500, "per box", "/images/categories/flower-boxes/flower-box-1.jpeg"],
  ["EGFF-069", "Autumn Chrysanthemum Box", "A floral gift box featuring Autumn Chrysanthemum, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 3500, "per box", "/images/categories/flower-boxes/flower-box-2.jpeg"],
  ["EGFF-070", "Red Rose Pearl Balloon Box", "A floral gift box featuring Red Rose Pearl, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 4000, "per box", "/images/categories/flower-boxes/flower-box-3.jpeg"],
  ["EGFF-071", "Sunflower + White Chrysanthemum + Purple Aster Flower Box", "A floral gift box featuring Sunflower + White Chrysanthemum + Purple Aster, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 5000, "per box", "/images/categories/flower-boxes/flower-box-4.jpeg"],
  ["EGFF-072", "Red Rose + Pink Chrysanthemum + White Gladiolus + White Lily Flower Box", "A floral gift box featuring Red Rose + Pink Chrysanthemum + White Gladiolus + White Lily, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 4000, "per box", "/images/categories/flower-boxes/flower-box-5.jpeg"],
  ["EGFF-073", "Pink Rose + Baby's Breath Flower Box", "A floral gift box featuring Pink Rose + Baby's Breath, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 3500, "per box", "/images/categories/flower-boxes/flower-box-6.jpeg"],
  ["EGFF-074", "Red Rose + White Gladiolus + White Chrysanthemum Teddy Box", "A floral gift box featuring Red Rose + White Gladiolus + White Chrysanthemum, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 4500, "per box", "/images/categories/flower-boxes/flower-box-7.jpeg"],
  ["EGFF-075", "Red Rose + White Gladiolus + Pink Chrysanthemum + Purple Aster Flower Box", "A floral gift box featuring Red Rose + White Gladiolus + Pink Chrysanthemum + Purple Aster, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 4500, "per box", "/images/categories/flower-boxes/flower-box-8.jpeg"],
  ["EGFF-076", "Peach Gladiolus + Mixed Chrysanthemum + Purple Aster Flower Box", "A floral gift box featuring Peach Gladiolus + Mixed Chrysanthemum + Purple Aster, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 6000, "per box", "/images/categories/flower-boxes/flower-box-9.jpeg"],
  ["EGFF-077", "Sunflower + White Gladiolus + White Chrysanthemum + Purple Aster Flower Box", "A floral gift box featuring Sunflower + White Gladiolus + White Chrysanthemum + Purple Aster, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 6000, "per box", "/images/categories/flower-boxes/flower-box-10.jpeg"],
  ["EGFF-078", "White & Yellow Chrysanthemum + Pink Amaryllis Flower Box", "A floral gift box featuring White & Yellow Chrysanthemum + Pink Amaryllis, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 8000, "per box", "/images/categories/flower-boxes/flower-box-11.jpeg"],
  ["EGFF-079", "Sunflower + White Tuberose + Baby's Breath Flower Box", "A floral gift box featuring Sunflower + White Tuberose + Baby's Breath, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 5500, "per box", "/images/categories/flower-boxes/flower-box-12.jpeg"],
  ["EGFF-080", "Pink & White Chrysanthemum + Baby's Breath Balloon Box", "A floral gift box featuring Pink & White Chrysanthemum + Baby's Breath, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 8500, "per box", "/images/categories/flower-boxes/flower-box-13.jpeg"],
  ["EGFF-081", "Red Rose + Pink & White Chrysanthemum + White Gladiolus Flower Box", "A floral gift box featuring Red Rose + Pink & White Chrysanthemum + White Gladiolus, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 5000, "per box", "/images/categories/flower-boxes/flower-box-14.jpeg"],
  ["EGFF-082", "Blue & White Rose + White Chrysanthemum Balloon Box", "A floral gift box featuring Blue & White Rose + White Chrysanthemum, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 6800, "per box", "/images/categories/flower-boxes/flower-box-15.jpeg"],
  ["EGFF-083", "Red Rose Heart Box", "A floral gift box featuring Red Rose Heart, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 7000, "per box", "/images/categories/flower-boxes/flower-box-16.jpeg"],
  ["EGFF-084", "Red & Pink Rose + Dairy Milk Chocolate Box", "A thoughtful floral gift box combining Red & Pink Rose + Dairy Milk Chocolate, created to make gifting moments extra special.", "Flower Boxes", "flower-boxes", 12000, "per box", "/images/categories/flower-boxes/flower-box-17.jpeg"],
  ["EGFF-085", "Red Star Balloon + White Chrysanthemum + Pink Gladiolus + Purple Aster Box", "A floral gift box featuring Red Star Balloon + White Chrysanthemum + Pink Gladiolus + Purple Aster, thoughtfully arranged for birthdays, celebrations and meaningful gifting.", "Flower Boxes", "flower-boxes", 5500, "per box", "/images/categories/flower-boxes/flower-box-18.jpeg"],

  // Special Floral Product
  ["EGFF-086", "Bridal Entry Flower Stand", "A bridal entry flower blanket designed to create a beautiful floral setting for a memorable wedding entrance.", "Floral Wristbands", "floral-wristbands", 55000, "per stand", "/images/categories/floral-wristbands/wristband-3.jpeg"],
];


const products = productData.map(
  ([id, name, description, category, categoryValue, price, unit, image]) => {
    const slug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    return {
      id,
      sku: id,
      name,
      slug: `${id}-${slug}`,
      description,
      category,
      categoryValue,
      price,
      unit,
      image,
    };
  }
);

export default products;

