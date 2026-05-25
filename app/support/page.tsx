// src/app/support/page.tsx
export default function SupportPage() {
  return (
    <div className="py-16 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">고객센터</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* 연락처 정보 카드 */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 h-fit">
          <h2 className="text-xl font-bold text-gray-900 mb-6">무엇을 도와드릴까요?</h2>
          
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500 font-bold mb-1">이메일 문의</p>
              <p className="text-lg font-medium text-gray-900">support@runnersmark.com</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-bold mb-1">전화 문의</p>
              <p className="text-lg font-medium text-gray-900">1588-0000</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-bold mb-1">운영 시간</p>
              <p className="text-gray-700">평일 10:00 - 17:00 (점심시간 12:00 - 13:00)</p>
              <p className="text-sm text-gray-500 mt-1">* 주말 및 공휴일 휴무 (마라톤 대회 당일은 비상 운영)</p>
            </div>
          </div>
        </div>

        {/* 1:1 문의 폼 (UI만 구현) */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6">1:1 문의 남기기</h2>
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">이름</label>
              <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="홍길동" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">이메일 주소</label>
              <input type="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="example@email.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">문의 내용</label>
              <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="기기 연동, 배송, 환불 등 궁금한 점을 남겨주세요."></textarea>
            </div>
            <button type="button" className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition">
              문의 접수하기
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}