
import { PropertyStatus, Property } from './types';

export const STATUS_COLORS = {
  [PropertyStatus.SOLD]: '#EF4444', // Red
  [PropertyStatus.RENTAL]: '#3B82F6', // Blue
  [PropertyStatus.SUCCESS]: '#10B981', // Green
};

export const WHATSAPP_NUMBER = '+201201972393';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: '1',
    lat: 30.0444,
    lng: 31.2357,
    address: 'وسط البلد، القاهرة',
    price: '2,500,000 ج.م',
    status: PropertyStatus.SUCCESS,
    description: 'شقة فاخرة تم بيعها بواسطة دليلك',
    createdAt: Date.now(),
    images: ['https://picsum.photos/400/300?random=1', 'https://picsum.photos/400/300?random=11']
  },
  {
    id: '2',
    lat: 30.0626,
    lng: 31.2497,
    address: 'الزمالك، القاهرة',
    price: '15,000 ج.م / شهر',
    status: PropertyStatus.RENTAL,
    description: 'شقة للإيجار إطلالة على النيل',
    createdAt: Date.now(),
    images: ['https://picsum.photos/400/300?random=2']
  }
];
