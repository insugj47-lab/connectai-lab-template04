import { motion } from 'framer-motion';
import { Wifi, Shield, DollarSign } from 'lucide-react';
import { CityData } from '../config/citiesData';

interface CityCardProps {
  city: CityData;
  onClick: () => void;
}

export function CityCard({ city, onClick }: CityCardProps) {
  // 한화 환산 집세 계산 (USD -> KRW로 단순 표시용, 1달러 = 1350원 기준 가정)
  const rentKrw = Math.round(city.monthlyRentUsd * 1350).toLocaleString();

  return (
    <motion.div
      onClick={onClick}
      className="relative overflow-hidden rounded-2xl cursor-pointer group border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 hover:border-white/30"
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* 도시 대표 사진 */}
      <div className="h-48 overflow-hidden relative">
        <img
          src={city.image}
          alt={city.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        {/* 안전 스코어 배지 */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md border border-white/10 text-white">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>안전 {city.safetyScore}</span>
        </div>

        {/* 국가 / 도시 */}
        <div className="absolute bottom-4 left-4 text-white">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-white/50 block">
            {city.country}
          </span>
          <h3 className="text-xl font-bold tracking-tight mt-0.5">{city.name}</h3>
        </div>
      </div>

      {/* 도시 주요 지표 */}
      <div className="p-5 flex flex-col gap-4">
        <p className="text-[13px] text-white/60 leading-relaxed min-h-[40px] line-clamp-2">
          {city.description}
        </p>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
          {/* 집세 정보 */}
          <div className="flex flex-col">
            <span className="text-[10px] text-white/40 uppercase tracking-wider">평균 집세</span>
            <div className="flex items-center gap-1 mt-1">
              <DollarSign className="w-3.5 h-3.5 text-white/80" />
              <span className="text-sm font-semibold text-white/90">
                ${city.monthlyRentUsd} <span className="text-[10px] text-white/40">/월</span>
              </span>
            </div>
            <span className="text-[10px] text-white/30 mt-0.5">약 {rentKrw}원</span>
          </div>

          {/* 인터넷 속도 */}
          <div className="flex flex-col">
            <span className="text-[10px] text-white/40 uppercase tracking-wider">인터넷 속도</span>
            <div className="flex items-center gap-1 mt-1 text-white/90">
              <Wifi className="w-3.5 h-3.5 text-white/80" />
              <span className="text-sm font-semibold">{city.internetSpeedMbps} Mbps</span>
            </div>
            <span className="text-[10px] text-white/30 mt-0.5">안정적 원격 근무</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
