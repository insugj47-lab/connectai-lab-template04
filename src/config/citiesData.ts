export interface CityData {
  id: string;
  name: string;
  nameEn: string;
  country: string;
  image: string;
  video?: string;
  currency: string;
  exchangeRate: number; // 1 단위 통화 대비 KRW (원)
  monthlyRentUsd: number; // USD 기준 집세
  monthlyLivingUsd: number; // USD 기준 생활비 (식비 등)
  monthlyLeisureUsd: number; // USD 기준 여가비
  monthlyTravelUsd: number; // USD 기준 내역 여행비
  internetSpeedMbps: number;
  safetyScore: number; // 5점 만점
  description: string;
}

export const CITIES_DATA: CityData[] = [
  {
    id: 'bali',
    name: '발리 (짱구/우붓)',
    nameEn: 'Bali',
    country: '인도네시아',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095810_ecea3dd2-fc5e-4e41-8696-4219290b6589.mp4',
    currency: 'IDR (루피아)',
    exchangeRate: 0.085, // 100 IDR = 8.5 KRW
    monthlyRentUsd: 650,
    monthlyLivingUsd: 450,
    monthlyLeisureUsd: 250,
    monthlyTravelUsd: 200,
    internetSpeedMbps: 45,
    safetyScore: 4.2,
    description: '서핑과 요가, 그리고 무한한 네트워킹 기회가 열려있는 전 세계 디지털 노마드의 성지입니다.',
  },
  {
    id: 'chiangmai',
    name: '치앙마이',
    nameEn: 'Chiang Mai',
    country: '태국',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095750_32a52ce0-2005-45c9-9093-41f03fde9530.mp4',
    currency: 'THB (바트)',
    exchangeRate: 38.2, // 1 THB = 38.2 KRW
    monthlyRentUsd: 400,
    monthlyLivingUsd: 350,
    monthlyLeisureUsd: 150,
    monthlyTravelUsd: 150,
    internetSpeedMbps: 150,
    safetyScore: 4.6,
    description: '저렴한 물가, 맛있는 태국 음식, 평화로운 사원과 훌륭한 코워킹 스페이스를 자랑하는 힐링 도시입니다.',
  },
  {
    id: 'tokyo',
    name: '도쿄',
    nameEn: 'Tokyo',
    country: '일본',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_092455_089c54f8-3b03-4966-9df1-e9746063d0ef.mp4',
    currency: 'JPY (엔)',
    exchangeRate: 8.9, // 1 JPY = 8.9 KRW
    monthlyRentUsd: 1100,
    monthlyLivingUsd: 700,
    monthlyLeisureUsd: 400,
    monthlyTravelUsd: 300,
    internetSpeedMbps: 320,
    safetyScore: 4.9,
    description: '최첨단 도시 인프라와 전통문화가 공존하며, 압도적인 치안과 초고속 인터넷 속도를 자랑합니다.',
  },
  {
    id: 'lisbon',
    name: '리스본',
    nameEn: 'Lisbon',
    country: '포르투갈',
    image: 'https://images.unsplash.com/photo-1509840144299-db508400a783?auto=format&fit=crop&w=800&q=80',
    currency: 'EUR (유로)',
    exchangeRate: 1490, // 1 EUR = 1490 KRW
    monthlyRentUsd: 1300,
    monthlyLivingUsd: 650,
    monthlyLeisureUsd: 350,
    monthlyTravelUsd: 400,
    internetSpeedMbps: 180,
    safetyScore: 4.5,
    description: '따뜻한 햇살과 파란 바다, 유럽 내에서 비교적 합리적인 비용으로 풍요로운 문화생활을 누릴 수 있는 곳입니다.',
  },
  {
    id: 'bangkok',
    name: '방콕',
    nameEn: 'Bangkok',
    country: '태국',
    image: 'https://images.unsplash.com/photo-1563492065561-827d4975b6a2?auto=format&fit=crop&w=800&q=80',
    currency: 'THB (바트)',
    exchangeRate: 38.2,
    monthlyRentUsd: 600,
    monthlyLivingUsd: 450,
    monthlyLeisureUsd: 250,
    monthlyTravelUsd: 200,
    internetSpeedMbps: 200,
    safetyScore: 4.1,
    description: '화려한 야경, 거대한 쇼핑몰, 대도시의 활기와 편리함을 고스란히 느낄 수 있는 대표적인 허브 시티입니다.',
  }
];
