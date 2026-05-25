// src/app/portfolio/page.tsx
"use client";

export default function PortfolioPage() {
  const intervalRecords = [
    { km: 1, time: "05:30", seconds: 330, heartRate: 142 },
    { km: 2, time: "05:35", seconds: 335, heartRate: 145 },
    { km: 3, time: "05:32", seconds: 332, heartRate: 148 },
    { km: 4, time: "05:40", seconds: 340, heartRate: 151 },
    { km: 5, time: "05:45", seconds: 345, heartRate: 153 },
  ];

  // 💡 선 그래프의 X, Y 좌표 자동 계산 로직
  // 빠른 페이스(초가 작음)가 그래프 위로 가고, 느린 페이스가 아래로 가도록 설정합니다.
  const minSeconds = Math.min(...intervalRecords.map(r => r.seconds));
  const maxSeconds = Math.max(...intervalRecords.map(r => r.seconds));
  const diff = maxSeconds - minSeconds || 1; 

  const points = intervalRecords.map((record, index) => {
    const x = 5 + (index / (intervalRecords.length - 1)) * 90; // X축 (5% ~ 95% 사이 간격)
    const y = 10 + ((record.seconds - minSeconds) / diff) * 80; // Y축 (10% ~ 90% 사이 간격)
    return { ...record, x, y };
  });

  // 점들을 잇는 SVG 선(Path) 그리기 명령어를 만듭니다. (M: 시작, L: 선긋기)
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');

  return (
    <div className="py-12 px-6 max-w-5xl mx-auto">
      {/* 1. 상단 헤더 영역 */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">나의 러닝 기록</h1>
          <p className="text-gray-500">팔찌로 측정한 구간 기록과 성장을 확인하세요.</p>
        </div>
        <button className="text-sm font-semibold bg-gray-900 text-white px-5 py-2.5 rounded-lg hover:bg-gray-800 transition shadow-sm">
          데이터 동기화 (Sync)
        </button>
      </div>

      {/* 2. 요약 통계 카드 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <p className="text-sm text-gray-500 mb-1">총 누적 거리</p>
          <p className="text-2xl font-bold text-gray-900">42.195 <span className="text-sm font-normal">km</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <p className="text-sm text-gray-500 mb-1">평균 페이스</p>
          <p className="text-2xl font-bold text-gray-900">5&apos;35&quot; <span className="text-sm font-normal">/km</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <p className="text-sm text-gray-500 mb-1">참가 대회 수</p>
          <p className="text-2xl font-bold text-gray-900">1 <span className="text-sm font-normal">회</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <p className="text-sm text-gray-500 mb-1">팔찌 배터리</p>
          <p className="text-2xl font-bold text-green-500">84 <span className="text-sm font-normal">%</span></p>
        </div>
      </div>

      {/* 3. 상세 내역 컨테이너 */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-gray-50 px-8 py-6 border-b border-gray-200 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-900">2026 서울 마라톤 (가상 기록)</h3>
            <p className="text-sm text-gray-500 mt-1">2026년 4월 측정 • 구간 기록 팔찌 연동</p>
          </div>
          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
            공식 기록 인증됨
          </span>
        </div>
        
        <div className="p-8">
          
          {/* 🚀 완전히 새로워진 선 그래프 (Line Chart) 영역 */}
          <div className="mb-16">
            <h4 className="text-sm font-bold text-gray-700 mb-8 flex items-center gap-2">
              📈 구간별 페이스 차트 (Pace Trend)
            </h4>
            
            <div className="relative w-full h-48 mt-6">
              {/* 배경 가이드라인 (그리드) */}
              <div className="absolute inset-0 flex flex-col justify-between pt-[10%] pb-[10%] z-0">
                <div className="border-t border-dashed border-gray-200 w-full h-0"></div>
                <div className="border-t border-dashed border-gray-200 w-full h-0"></div>
                <div className="border-t border-dashed border-gray-200 w-full h-0"></div>
              </div>

              {/* 점들을 잇는 파란색 SVG 선 */}
              <svg className="absolute inset-0 w-full h-full overflow-visible z-10" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path 
                  d={pathD} 
                  fill="none" 
                  stroke="#2563eb" /* blue-600 */
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* 각 구간의 점(Dot)과 툴팁, X축 라벨 */}
              {points.map((point) => (
                <div key={point.km}>
                  {/* 동그란 점 */}
                  <div 
                    className="absolute w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-sm cursor-pointer group hover:scale-150 hover:bg-blue-800 transition-all z-20"
                    style={{ left: `calc(${point.x}% - 8px)`, top: `calc(${point.y}% - 8px)` }}
                  >
                    {/* 마우스 올릴 때 나오는 툴팁 */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gray-900 text-white text-xs py-1.5 px-3 rounded-lg whitespace-nowrap shadow-xl pointer-events-none">
                      <span className="font-bold">{point.time}</span> / {point.heartRate} bpm
                      {/* 말풍선 꼬리 */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                  
                  {/* X축 숫자 (거리) */}
                  <div 
                    className="absolute bottom-[-30px] w-10 text-center text-xs font-bold text-gray-500 -translate-x-1/2"
                    style={{ left: `${point.x}%` }}
                  >
                    {point.km}km
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h4 className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2 border-t border-gray-100 pt-8">
            📍 1km 송신기 통과 상세 데이터
          </h4>
          <div className="space-y-3">
            {intervalRecords.map((record) => (
              <div key={record.km} className="flex justify-between items-center bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-blue-200 transition">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center shadow-sm">
                    {record.km}
                  </div>
                  <span className="font-semibold text-gray-700">{record.km}km 지점 통과</span>
                </div>
                <div className="flex gap-8 text-right">
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">구간 페이스</p>
                    <p className="font-bold text-gray-900">{record.time}</p>
                  </div>
                  <div className="hidden sm:block w-20">
                    <p className="text-xs text-gray-500 mb-0.5">심박수</p>
                    <p className="font-semibold text-rose-500">{record.heartRate} bpm</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
}