import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6">
      
      {/* 1. 메인 배너 영역 (Hero Section) */}
      <section className="text-center mb-24 mt-10">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6 text-gray-900">
          모든 1km의 순간을 <span className="text-blue-600">완벽하게 기록</span>하다
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          마라톤 구간 기록 팔찌 하나로 레이스에만 집중하세요. 
          송신기를 통과하는 순간, 당신의 모든 스플릿 타임이 영구적인 기념품이 됩니다.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/shop" className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition">
            대여 예약하기
          </Link>
          <button className="bg-white border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition">
            기능 자세히 보기
          </button>
        </div>
      </section>

      {/* 2. 주요 기능 소개 영역 */}
      <section className="grid md:grid-cols-3 gap-8 w-full max-w-5xl">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
          <div className="text-4xl mb-4">📍</div>
          <h3 className="text-xl font-bold mb-2">1km 송신기 자동 인식</h3>
          <p className="text-gray-500">지정된 거리 구간을 통과할 때마다 자동으로 인터벌 타임을 측정하고 저장합니다.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
          <div className="text-4xl mb-4">💧</div>
          <h3 className="text-xl font-bold mb-2">땀과 마찰에 강한 소재</h3>
          <p className="text-gray-500">풀코스 마라톤의 격렬한 움직임과 땀방울에도 피부 자극 없이 가볍게 밀착됩니다.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-xl font-bold mb-2">나만의 데이터 연동</h3>
          <p className="text-gray-500">러닝 포트폴리오를 구축하여 레이스 후에도 나의 성장 기록을 한눈에 확인하세요.</p>
        </div>
      </section>

    </div>
  );
}