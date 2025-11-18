const BASE_URL = 'https://unsplash.it';

export function getImageFromId(id) {
  return `${BASE_URL}/600/600?image=${id}`;
}

export async function fetchImages() {
  const items = [];
  for (let i = 0; i < 20; i++) {
    items.push({ id: i, author: `User ${i + 1}` });
  }
  return new Promise(resolve => setTimeout(() => resolve(items), 1500));
}
