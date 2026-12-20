export interface Camera {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const RAW_CAMERAS = [
  {
    id: 1,
    name: 'Sony RX1R III',
    price: 2499,
    image:
      'https://apprendre-la-photo.fr/wp-content/uploads/2026/02/Sony-RX1R-III.jpg',
  },
  {
    id: 2,
    name: 'Sony Alpha 7 IV',
    price: 2699,
    image:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'Fujifilm X100VI',
    price: 1799,
    image:
      'https://m.media-amazon.com/images/I/81zkoaX9WEL._AC_UF894,1000_QL80_.jpg',
  },
  {
    id: 4,
    name: 'Nikon Z8',
    price: 3999,
    image:
      'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Lumix S5 II',
    price: 1999,
    image:
      'https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: 'Leica Q3',
    price: 5950,
    image:
      'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    name: 'Fujifilm X100VI Silver',
    price: 2199,
    image:
      'https://img.pccomponentes.com/articles/1098/10982251/1347-camara-compacta-fujifilm-x100vi-402mp-zoom-digital-wifi-nd-interno-plata-b61034ff-2c77-4830-a04f-8d6b6ed658de.jpg',
  },
  {
    id: 8,
    name: 'Pentax 17',
    price: 1049,
    image:
      'https://pentax.eu/cdn/shop/files/pentax-17-5.jpg?v=777705029898999996',
  },
  {
    id: 9,
    name: 'Sony ZV-E10 II',
    price: 1099,
    image:
      'https://images.unsplash.com/photo-1519638831568-d9897f54ed69?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 10,
    name: 'Canon EOS R50',
    price: 829,
    image:
      'https://images.unsplash.com/photo-1500634245200-e5245c7574ef?auto=format&fit=crop&w=600&q=80',
  },
];

export const CAMERAS: Camera[] = RAW_CAMERAS.map((cam) => ({
  ...cam,
  slug: toSlug(cam.name),
}));

export function getAllCameras(): Camera[] {
  return CAMERAS;
}

export function getCameraBySlug(slug: string): Camera | undefined {
  const trimmed = slug?.trim();
  if (!trimmed) {
    return undefined;
  }

  let normalized = trimmed.toLowerCase();
  try {
    normalized = decodeURIComponent(normalized).trim();
  } catch {
    return undefined;
  }

  return CAMERAS.find((cam) => cam.slug === normalized);
}