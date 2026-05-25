// src/app/privacy/page.tsx
export default function PrivacyPage() {
  return (
    <div className="py-16 px-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">개인정보처리방침</h1>
      
      <div className="bg-white border border-gray-200 rounded-2xl p-8 text-gray-600 leading-relaxed space-y-8 shadow-sm">
        <p className="font-medium text-gray-900">Runners Mark는 고객님의 개인정보 및 러닝 데이터를 매우 안전하고 소중하게 다루고 있습니다.</p>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">1. 수집하는 개인정보 항목</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>필수항목:</strong> 이름, 연락처, 배송지 주소, 결제 정보 (기기 대여/구매 및 배송 목적)</li>
            <li><strong>건강 및 활동 데이터:</strong> 1km 구간별 스플릿 타임, 레이스 기록</li>
            <li><strong>선택항목 (외부 앱 연동 시):</strong> Samsung Health 및 Strava API를 통해 제공되는 심박수 및 활동 데이터</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">2. 개인정보의 이용 목적</h2>
          <p>수집된 데이터는 오직 사용자의 나의 러닝 기록(포트폴리오) 시각화 및 서비스 제공 목적으로만 사용되며, 타깃 광고나 제3자에게 절대 판매되지 않습니다.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">3. 개인정보의 보유 및 파기</h2>
          <p>회원 탈퇴 시 또는 데이터 삭제 요청 시, 당사 서버에 저장된 모든 러닝 데이터 및 개인정보는 복구 불가능한 방법으로 즉시 지체 없이 파기됩니다.</p>
        </section>
      </div>
    </div>
  );
}