import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center pb-24">
      
      {/* 1. 메인 히어로 섹션 (카피라이팅 변경) */}
      <section className="w-full bg-gradient-to-b from-blue-50 to-white text-center py-28 px-6 mb-16">
        <h1 className="text-5xl md:text-4xl font-extrabold tracking-tight mb-6 text-gray-900 leading-tight">
          스마트폰은 내려놓고 <br className="md:hidden" />
          <span className="text-blue-600">오직 달리기에만 집중</span>하세요
        </h1>
        <p className="text-l text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          언제까지 고층 빌딩 사이에서 튀어버리는 GPS 기록을 보며 달리실 건가요? <br className="hidden md:block" />
          오차 없는 100% 정확한 구간 측정, 핸드폰 없는 진정한 자유를 경험해 보세요.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/shop" className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200">
            대여 예약하기
          </Link>
          <button className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 hover:border-gray-300 transition">
            기능 자세히 보기
          </button>
        </div>
      </section>

      {/* 2. 주요 기능 소개 영역 (러너들의 Pain Point 해결 위주로 변경) */}
      <section className="grid md:grid-cols-3 gap-8 w-full max-w-5xl px-6 mb-32">
        
        {/* 특징 1: 빌딩 숲 GPS 오차 해결 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
          <h3 className="text-xl font-bold mb-3 text-gray-900">빌딩 숲에서도 100% 정확성</h3>
          <p className="text-gray-500 leading-relaxed">
            고층 빌딩 사이를 지날 때마다 망가지는 GPS에 지치셨나요? 대회 코스에 설치된 1km 송신기를 직접 인식하여 환경에 영향받지 않는 완벽한 스플릿 타임을 보장합니다.
          </p>
        </div>
        
        {/* 특징 2: 스마트폰 없는 가벼움 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
          <h3 className="text-xl font-bold mb-3 text-gray-900">스마트폰 없는 궁극의 가벼움</h3>
          <p className="text-gray-500 leading-relaxed">
            무거운 스마트폰이나 땀이 차는 거추장스러운 암밴드는 이제 필요 없습니다. 팔찌 하나만 차고 출발선을 넘으세요. 레이스 본연의 감각에만 온전히 집중할 수 있습니다.
          </p>
        </div>
        
        {/* 특징 3: 공식 기록과의 일치 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
          <h3 className="text-xl font-bold mb-3 text-gray-900">흔들리지 않는 페이스메이커</h3>
          <p className="text-gray-500 leading-relaxed">
            내 시계는 벌써 5km인데, 실제 표지판은 왜 아직 4.8km일까? 더 이상 부정확한 페이스에 흔들리지 마세요. 대회 공식 구간에 맞춘 정확한 측정으로 완벽한 완주를 이끕니다.
          </p>
        </div>
      </section>

      {/* 3. 작동 방식 스텝 (기존 유지) */}
      <section className="w-full max-w-5xl px-6 mb-32 bg-gray-50 py-16 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-16 text-gray-900">어떻게 사용하나요?</h2>
        <div className="grid md:grid-cols-3 gap-12 text-center relative">
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-0.5 bg-gray-200 -z-10"></div>
          <div>
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md z-10">1</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">대여 및 착용</h3>
            <p className="text-gray-500">대회 일정에 맞춰 배송받은 팔찌를 착용합니다. 오프닝 애니메이션과 함께 기기가 활성화됩니다.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md z-10">2</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">레이스 집중</h3>
            <p className="text-gray-500">출발선을 넘는 순간 측정이 시작되며, 1km 송신기를 지날 때마다 스플릿 타임이 기록됩니다.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md z-10">3</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">기록 확인</h3>
            <p className="text-gray-500">대회 종료 후, 웹사이트에 연동하여 구간별 페이스와 기록을 영구적인 포트폴리오로 남기세요.</p>
          </div>
        </div>
      </section>

      {/* 4. 자주 묻는 질문 (기존 유지) */}
      <section className="w-full max-w-3xl px-6">
        <h2 className="text-3xl font-extrabold text-center mb-10 text-gray-900">자주 묻는 질문</h2>
        <div className="space-y-4">
          <details className="group bg-white border border-gray-200 rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex items-center justify-between p-6 font-bold cursor-pointer text-gray-900">
              땀을 많이 흘리는데 피부에 쓸리지 않나요?
              <span className="transition duration-300 group-open:-rotate-180 text-blue-600">▼</span>
            </summary>
            <div className="px-6 pb-6 text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
              네, 마라토너들의 가장 큰 고민을 해결하기 위해 땀과 마찰에 강한 특수 소재 스트랩을 채택했습니다. 42.195km 풀코스를 뛰는 내내 피부 자극 없이 기기에만 집중하실 수 있습니다.
            </div>
          </details>

          <details className="group bg-white border border-gray-200 rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex items-center justify-between p-6 font-bold cursor-pointer text-gray-900">
              음성 안내(TTS) 톤을 바꿀 수 있나요?
              <span className="transition duration-300 group-open:-rotate-180 text-blue-600">▼</span>
            </summary>
            <div className="px-6 pb-6 text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
              구매하신 고객님들에 한하여 TTS 안내 음성의 톤을 취향에 맞게 커스텀할 수 있는 전용 프로그램을 제공하고 있습니다. 나에게 가장 힘이 되는 목소리로 페이스를 유지해 보세요.
            </div>
          </details>

          <details className="group bg-white border border-gray-200 rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex items-center justify-between p-6 font-bold cursor-pointer text-gray-900">
              다른 러닝 앱과 데이터 동기화가 되나요?
              <span className="transition duration-300 group-open:-rotate-180 text-blue-600">▼</span>
            </summary>
            <div className="px-6 pb-6 text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
              현재 삼성 헬스(Samsung Health) 및 스트라바(Strava) API와의 연동을 지원할 예정입니다. 팔찌로 측정된 정확한 구간 기록을 기존에 쓰시던 포트폴리오에 손쉽게 통합할 수 있습니다.
            </div>
          </details>
        </div>
      </section>

    </div>
  );
}