import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Send, Star, User, Shield, Wifi } from 'lucide-react';
import { CityData } from '../config/citiesData';

interface CityDetailModalProps {
  city: CityData;
  onClose: () => void;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  duration: number; // 30 or 100
  text: string;
  date: string;
}

export function CityDetailModal({ city, onClose }: CityDetailModalProps) {
  const [durationMode, setDurationMode] = useState<30 | 100>(30);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState('');

  // 1달러당 한화 환율 계산 기준 (1달러 = 1350원 기준 시뮬레이션)
  const usdToKrwRate = 1350;

  // 비용 산출
  const multiplier = durationMode === 30 ? 1 : 3.3; // 100일은 3.3배
  const rentCost = Math.round(city.monthlyRentUsd * multiplier);
  const livingCost = Math.round(city.monthlyLivingUsd * multiplier);
  const leisureCost = Math.round(city.monthlyLeisureUsd * multiplier);
  const travelCost = Math.round(city.monthlyTravelUsd * multiplier);
  const totalUsd = rentCost + livingCost + leisureCost + travelCost;
  const totalKrw = totalUsd * usdToKrwRate;

  // LocalStorage 후기 로드
  useEffect(() => {
    const saved = localStorage.getItem(`reviews_${city.id}`);
    if (saved) {
      setReviews(JSON.parse(saved));
    } else {
      // 기본 가이드 후기 1개 삽입
      const defaultReviews: Review[] = [
        {
          id: '1',
          author: '글로벌 노마드 김민수',
          rating: 5,
          duration: 30,
          text: `이 도시는 인프라도 좋고 현지 물가도 아주 매력적입니다! 특히 코워킹 스페이스 네트워크가 너무 잘 되어 있어요. 다음에는 100일 살기로 와보려고 합니다.`,
          date: '2026-06-25',
        },
      ];
      setReviews(defaultReviews);
      localStorage.setItem(`reviews_${city.id}`, JSON.stringify(defaultReviews));
    }
  }, [city.id]);

  // 후기 등록
  const handleSubmitReview = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newText.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      author: newAuthor,
      rating: newRating,
      duration: durationMode,
      text: newText,
      date: new Date().toISOString().split('T')[0],
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem(`reviews_${city.id}`, JSON.stringify(updated));

    setNewAuthor('');
    setNewText('');
    setNewRating(5);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      {/* 바깥 영역 클릭시 닫힘 */}
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl bg-zinc-900/90 border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col md:flex-row backdrop-blur-xl"
      >
        {/* 왼쪽: 미디어 / 도시 요약 */}
        <div className="md:w-5/12 h-64 md:h-auto relative flex flex-col justify-end p-8 bg-cover bg-center min-h-[300px]" style={{ backgroundImage: `url(${city.image})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          
          <div className="relative z-10 text-white flex flex-col gap-3">
            <span className="text-[12px] font-bold tracking-widest text-emerald-400 uppercase">{city.country}</span>
            <h2 className="text-4xl font-extrabold tracking-tight leading-none">{city.nameEn}</h2>
            <h3 className="text-xl font-medium text-white/80">{city.name}</h3>
            <p className="text-[13px] text-white/70 leading-relaxed mt-2">{city.description}</p>
            
            <div className="flex gap-4 mt-4 pt-4 border-t border-white/10 text-white/90">
              <div className="flex items-center gap-1.5 text-xs">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>안전 {city.safetyScore}/5.0</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Wifi className="w-4 h-4 text-cyan-400" />
                <span>인터넷 {city.internetSpeedMbps} Mbps</span>
              </div>
            </div>
          </div>
        </div>

        {/* 오른쪽: 상세 시뮬레이터 & 후기 */}
        <div className="md:w-7/12 p-6 sm:p-8 overflow-y-auto flex flex-col gap-6 max-h-[60vh] md:max-h-[90vh]">
          {/* 헤더 및 닫기 */}
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-400" />
              살아보기 예산 계산기
            </h4>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 기간 토글 */}
          <div className="flex items-center gap-4 bg-white/5 p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setDurationMode(30)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                durationMode === 30
                  ? 'bg-emerald-500 text-white shadow-lg'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              한달 살기 (30일)
            </button>
            <button
              onClick={() => setDurationMode(100)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                durationMode === 100
                  ? 'bg-emerald-500 text-white shadow-lg'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              100일 살기 (100일)
            </button>
          </div>

          {/* 비용 세부 내역 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
              <span className="text-[11px] text-white/40 block">주거비 (월세)</span>
              <span className="text-lg font-bold text-white mt-1 block">${rentCost.toLocaleString()}</span>
              <span className="text-xs text-white/30">약 {Math.round(rentCost * usdToKrwRate).toLocaleString()}원</span>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
              <span className="text-[11px] text-white/40 block">기본 생활비 (식비 등)</span>
              <span className="text-lg font-bold text-white mt-1 block">${livingCost.toLocaleString()}</span>
              <span className="text-xs text-white/30">약 {Math.round(livingCost * usdToKrwRate).toLocaleString()}원</span>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
              <span className="text-[11px] text-white/40 block">여가 및 힐링비</span>
              <span className="text-lg font-bold text-white mt-1 block">${leisureCost.toLocaleString()}</span>
              <span className="text-xs text-white/30">약 {Math.round(leisureCost * usdToKrwRate).toLocaleString()}원</span>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
              <span className="text-[11px] text-white/40 block">도시 내외 여행비</span>
              <span className="text-lg font-bold text-white mt-1 block">${travelCost.toLocaleString()}</span>
              <span className="text-xs text-white/30">약 {Math.round(travelCost * usdToKrwRate).toLocaleString()}원</span>
            </div>
          </div>

          {/* 총 합계 */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 to-cyan-950/40 border border-white/10 flex justify-between items-center">
            <div>
              <span className="text-xs text-white/50 block font-medium">총 예상 정착 자금 ({durationMode}일)</span>
              <span className="text-2xl font-black text-emerald-400 mt-1 block">
                {totalKrw.toLocaleString()} 원
              </span>
            </div>
            <div className="text-right">
              <span className="text-sm text-white/30 block">기준 환율 적용</span>
              <span className="text-lg font-bold text-white/80">${totalUsd.toLocaleString()} USD</span>
            </div>
          </div>

          {/* 후기 기록편 */}
          <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
            <h5 className="text-[15px] font-bold text-white flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              생생한 노마드 후기 ({reviews.length})
            </h5>

            {/* 후기 작성 폼 */}
            <form onSubmit={handleSubmitReview} className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl flex flex-col gap-3">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="닉네임 (예: 우붓 러버)"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-emerald-500"
                  required
                />
                
                {/* 별점 선택 */}
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="bg-zinc-800 border border-white/10 rounded-xl px-2 py-2 text-xs text-amber-400 font-bold focus:outline-none focus:border-emerald-500"
                >
                  <option value={5}>★★★★★ 5</option>
                  <option value={4}>★★★★☆ 4</option>
                  <option value={3}>★★★☆☆ 3</option>
                  <option value={2}>★★☆☆☆ 2</option>
                  <option value={1}>★☆☆☆☆ 1</option>
                </select>
              </div>

              <div className="relative">
                <textarea
                  placeholder="여기에 한달 살기 실제 비용이나 경험 팁을 자유롭게 공유해 주세요!"
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  className="w-full h-16 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-emerald-500 resize-none"
                  required
                />
                <button
                  type="submit"
                  className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* 후기 리스트 */}
            <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-1">
              <AnimatePresence>
                {reviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-2"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <User className="w-3 h-3 text-emerald-400" />
                        </div>
                        <span className="text-xs font-semibold text-white/90">{rev.author}</span>
                        <span className="text-[10px] bg-white/10 text-white/60 px-1.5 py-0.5 rounded">
                          {rev.duration}일 체험
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] text-amber-400 font-bold">
                          {'★'.repeat(rev.rating)}
                        </span>
                        <span className="text-[10px] text-white/30 ml-2">{rev.date}</span>
                      </div>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed pl-8">
                      {rev.text}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
