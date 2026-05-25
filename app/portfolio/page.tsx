// src/app/portfolio/page.tsx
export default function PortfolioPage() {
  return (
    <div className="py-12 px-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">나의 러닝 기록</h1>
          <p className="text-gray-500">팔찌로 측정한 대회 스플릿 타임과 훈련 데이터를 관리하세요.</p>
        </div>
        <div className="flex gap-2">
          {/* 외부 데이터 연동 버튼들 */}
          <button className="text-sm font-semibold bg-orange-100 text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-200">
            Strava 연동
          </button>
          <button className="text-sm font-semibold bg-blue-100 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-200">
            Samsung Health 연동
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm text-center py-20">
        <div className="text-5xl mb-4"></div>
        <h3 className="text-xl font-bold text-gray-700 mb-2">아직 기록된 대회가 없습니다.</h3>
        <p className="text-gray-500">팔찌를 대여하고 첫 마라톤 기록을 남겨보세요!</p>
      </div>
    </div>
  );
}