import React from 'react';

interface EgyptGovernorateSelectProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
  language: string;
}

export type Governorate = {
  id: string; // identifier (use English name as id)
  nameEn: string;
  nameAr: string;
  price: number; // delivery price in EGP
};

export const GOVERNORATES: Governorate[] = [
  { id: 'Cairo', nameEn: 'Cairo', nameAr: 'القاهرة', price: 30 },
  { id: 'Giza', nameEn: 'Giza', nameAr: 'الجيزة', price: 30 },
//   { id: 'Alexandria', nameEn: 'Alexandria', nameAr: 'الإسكندرية', price: 50 },
//   { id: 'Dakahlia', nameEn: 'Dakahlia', nameAr: 'الدقهلية', price: 55 },
//   { id: 'Red Sea', nameEn: 'Red Sea', nameAr: 'البحر الأحمر', price: 100 },
//   { id: 'Beheira', nameEn: 'Beheira', nameAr: 'البحيرة', price: 60 },
//   { id: 'Fayoum', nameEn: 'Fayoum', nameAr: 'الفيوم', price: 45 },
//   { id: 'Gharbia', nameEn: 'Gharbia', nameAr: 'الغربية', price: 50 },
//   { id: 'Ismailia', nameEn: 'Ismailia', nameAr: 'الإسماعيلية', price: 65 },
//   { id: 'Menofia', nameEn: 'Menofia', nameAr: 'المنوفية', price: 50 },
//   { id: 'Minya', nameEn: 'Minya', nameAr: 'المنيا', price: 80 },
//   { id: 'Qaliubiya', nameEn: 'Qaliubiya', nameAr: 'القليوبية', price: 40 },
//   { id: 'New Valley', nameEn: 'New Valley', nameAr: 'الوادي الجديد', price: 120 },
//   { id: 'Suez', nameEn: 'Suez', nameAr: 'السويس', price: 60 },
//   { id: 'Aswan', nameEn: 'Aswan', nameAr: 'أسوان', price: 95 },
//   { id: 'Assiut', nameEn: 'Assiut', nameAr: 'أسيوط', price: 85 },
//   { id: 'Beni Suef', nameEn: 'Beni Suef', nameAr: 'بني سويف', price: 70 },
//   { id: 'Port Said', nameEn: 'Port Said', nameAr: 'بورسعيد', price: 60 },
//   { id: 'Damietta', nameEn: 'Damietta', nameAr: 'دمياط', price: 60 },
//   { id: 'Sharkia', nameEn: 'Sharkia', nameAr: 'الشرقية', price: 55 },
//   { id: 'South Sinai', nameEn: 'South Sinai', nameAr: 'جنوب سيناء', price: 150 },
//   { id: 'Kafr El Sheikh', nameEn: 'Kafr El Sheikh', nameAr: 'كفر الشيخ', price: 55 },
//   { id: 'Matrouh', nameEn: 'Matrouh', nameAr: 'مطروح', price: 90 },
//   { id: 'Luxor', nameEn: 'Luxor', nameAr: 'الأقصر', price: 90 },
//   { id: 'Qena', nameEn: 'Qena', nameAr: 'قنا', price: 90 },
//   { id: 'North Sinai', nameEn: 'North Sinai', nameAr: 'شمال سيناء', price: 140 },
//   { id: 'Sohag', nameEn: 'Sohag', nameAr: 'سوهاج', price: 85 }
];

const governorateMap: Record<string, Governorate> = GOVERNORATES.reduce((acc, g) => {
  acc[g.id] = g;
  return acc;
}, {} as Record<string, Governorate>);

export const getDeliveryPrice = (id?: string | null) => {
  if (!id) return 0;
  const g = governorateMap[id];
  return g ? g.price : 0;
};

const EgyptGovernorateSelect: React.FC<EgyptGovernorateSelectProps> = ({ value, onChange, required, language }) => (
  <select
    name="government"
    value={value}
    onChange={onChange}
    required={required}
    style={{ backgroundColor: '', color: 'grey' }}
    className="athar-input w-full rounded-lg border border-border bg-muted/10 text-primary focus:ring-primary focus:border-primary shadow-sm px-4 py-3"
  >
    <option value="">{language === 'ar' ? 'أختر محافظتك' : 'Select Governorate'}</option>
    {GOVERNORATES.map(g => (
      <option key={g.id} value={g.id}>{language === 'ar' ? g.nameAr : g.nameEn}</option>
    ))}
  </select>
);

export default EgyptGovernorateSelect;
