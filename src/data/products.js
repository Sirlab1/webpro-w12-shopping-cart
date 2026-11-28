// Image files live in /public/images. BASE_URL keeps the paths working
// when the built site is hosted in a sub-folder (GitHub Pages).
const img = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const products = [
  { id: 1, name: 'Dot-grid notebook', price: 9, image: img('notebook.svg'), description: 'A5, 120 pages, lies flat when open.' },
  { id: 2, name: 'Mechanical pencil', price: 6.5, image: img('pencil.svg'), description: '0.5 mm lead, metal grip, refillable.' },
  { id: 3, name: 'Desk lamp', price: 34, image: img('lamp.svg'), description: 'Warm LED light with three brightness levels.' },
  { id: 4, name: 'Studio headphones', price: 59, image: img('headphones.svg'), description: 'Closed-back, folds flat for your bag.' },
  { id: 5, name: 'Ceramic mug', price: 12, image: img('mug.svg'), description: '350 ml, dishwasher safe.' },
  { id: 6, name: 'Day backpack', price: 48, image: img('backpack.svg'), description: 'Fits a 15-inch laptop and a lunch box.' },
];
