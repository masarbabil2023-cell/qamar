export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  currency: string;
  city: string;
  mileage: number;
  engine: string;
  transmission: 'أوتوماتيك' | 'عادي';
  fuelType: 'بنزين' | 'ديزل' | 'هجين';
  condition: 'جديد' | 'مستعمل';
  images: string[];
  description: string;
  features: string[];
  seller: {
    name: string;
    phone: string;
    whatsapp: string;
  };
  isFeatured?: boolean;
  isHotDeal?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author: string;
}

export const MOCK_CARS: Car[] = [
  {
    id: '1',
    brand: 'تويوتا',
    model: 'لاند كروزر VXR',
    year: 2024,
    price: 95000,
    currency: '$',
    city: 'بغداد',
    mileage: 0,
    engine: '3.5L Twin Turbo',
    transmission: 'أوتوماتيك',
    fuelType: 'بنزين',
    condition: 'جديد',
    images: ['https://images.unsplash.com/photo-1594568284297-7c64464062b1?q=80&w=2070&auto=format&fit=crop', 'https://images.unsplash.com/photo-1594568284297-7c64464062b1?q=80&w=2070&auto=format&fit=crop'],
    description: 'تويوتا لاند كروزر الجديدة كلياً، كاملة المواصفات، ضمان الشركة.',
    features: ['فتحة سقف', 'كراسي جلد', 'نظام ملاحة', 'رادار'],
    seller: { name: 'معرض النخبة', phone: '07701234567', whatsapp: '9647701234567' },
    isFeatured: true
  },
  {
    id: '2',
    brand: 'هيونداي',
    model: 'توسان',
    year: 2023,
    price: 28500,
    currency: '$',
    city: 'أربيل',
    mileage: 15000,
    engine: '2.0L',
    transmission: 'أوتوماتيك',
    fuelType: 'بنزين',
    condition: 'مستعمل',
    images: ['https://images.unsplash.com/photo-1621135802920-133df287f89c?q=80&w=2070&auto=format&fit=crop'],
    description: 'سيارة نظيفة جداً، استخدام شخصي، صبغ وكالة.',
    features: ['بصمة', 'شاشة', 'كاميرا خلفية'],
    seller: { name: 'أحمد علي', phone: '07501234567', whatsapp: '9647501234567' },
    isHotDeal: true
  },
  {
    id: '3',
    brand: 'كيا',
    model: 'سورينتو',
    year: 2022,
    price: 32000,
    currency: '$',
    city: 'البصرة',
    mileage: 45000,
    engine: '2.5L',
    transmission: 'أوتوماتيك',
    fuelType: 'بنزين',
    condition: 'مستعمل',
    images: ['https://images.unsplash.com/photo-1631295868223-63265b40d9e4?q=80&w=2070&auto=format&fit=crop'],
    description: '7 مقاعد، عائلية بامتياز، صيانة دورية في الوكالة.',
    features: ['7 مقاعد', 'دفع رباعي', 'حساسات'],
    seller: { name: 'معرض الجنوب', phone: '07801234567', whatsapp: '9647801234567' }
  }
];

export const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'أهم 5 نصائح قبل شراء سيارة مستعملة في العراق',
    excerpt: 'تعرف على الخطوات الأساسية لتجنب الغش وضمان الحصول على أفضل قيمة مقابل مالك.',
    content: '...',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=2070&auto=format&fit=crop',
    date: '2024-03-20',
    category: 'نصائح الشراء',
    author: 'فريق سيارتي'
  },
  {
    id: '2',
    title: 'مقارنة بين تويوتا كورولا وهيونداي إلنترا 2024',
    excerpt: 'أيهما الأنسب للشوارع العراقية؟ مقارنة شاملة للمواصفات والأسعار وتوفر قطع الغيار.',
    content: '...',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop',
    date: '2024-03-18',
    category: 'مقارنات',
    author: 'أحمد المهندس'
  }
];
