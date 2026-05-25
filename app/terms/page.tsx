// src/app/terms/page.tsx
export default function TermsPage() {
  return (
    <div className="py-16 px-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">이용약관</h1>
      
      <div className="bg-white border border-gray-200 rounded-2xl p-8 text-gray-600 leading-relaxed space-y-8 shadow-sm">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">제 1 조 (목적)</h2>
          <p>본 약관은 Runners Mark(이하 회사)가 제공하는 마라톤 구간 기록 팔찌(이하 기기) 대여 및 구매 서비스, 그리고 웹사이트 이용과 관련하여 회사와 이용자의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">제 2 조 (기기의 대여 및 반납)</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>대여 신청한 기기는 예약한 마라톤 대회일 기준 최소 2일 전까지 배송됩니다.</li>
            <li>이용자는 대회 종료 후 3일 이내에 동봉된 반납용 택배 패키지를 이용하여 기기를 반납해야 합니다.</li>
            <li>연체 시 일 단위로 추가 요금이 부과될 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">제 3 조 (파손 및 분실에 대한 책임)</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>기기는 땀과 마찰에 강한 특수 소재로 제작되었으나, 이용자의 고의 또는 중대한 과실로 인해 하드웨어(1km 송신기 인식 센서, LCD 화면 등)가 파손되거나 분실된 경우, 이용자에게 수리비 또는 기기 원가에 해당하는 배상액이 청구될 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">제 4 조 (환불 규정)</h2>
          <p>대회 취소 등의 사유로 대여를 취소할 경우, 기기 발송 전일 경우 전액 환불되며 발송된 이후에는 왕복 배송비를 제외한 금액이 환불됩니다.</p>
        </section>
      </div>
    </div>
  );
}