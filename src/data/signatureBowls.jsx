import { dishImages } from './foodPlaceholders';

const bowl = (id, name, description, price) => ({
  id,
  name,
  description,
  price,
  image: dishImages[id],
});

export const signatureBowls = [
  bowl(
    'butter-chicken',
    'Butter Chicken',
    'Our signature bowl — tandoori chicken in a rich, silky makhani gravy.',
    580
  ),
  bowl(
    'paneer-makhani',
    'Paneer Makhani',
    'Creamy cottage cheese simmered in cashew tomato perfection.',
    480
  ),
  bowl(
    'dal-makhani',
    'Dal Makhani',
    'Black lentils slow-cooked for hours until luxuriously smooth.',
    380
  ),
  bowl(
    'kadhai-paneer',
    'Kadhai Paneer',
    'Bold wok spices with fresh paneer and roasted bell peppers.',
    460
  ),
];
