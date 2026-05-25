"use client";

import { useState } from "react";

// 💡 새롭게 추가된 가상의 마라톤 대회 목록 데이터입니다.
const marathonEvents = [
  { id: "event-1", name: "2026 서울 하프 마라톤", date: "2026. 09. 06" },
  { id: "event-2", name: "2026 춘천 마라톤", date: "2026. 10. 25" },
  { id: "event-3", name: "2026 JTBC 서울 마라톤", date: "2026. 11. 01" },
  { id: "event-4", name: "2026 동아 마라톤", date: "2026. 11. 15" },
];

export default function ShopPage() {
  const [selectedOption, setSelectedOption] = useState<"none" | "rent" | "buy">("none");
  const [rentDays, setRentDays] = useState(3);
  const [quantity, setQuantity] = useState(1);
  
  // 💡 상태 변경: 날짜 대신 '선택된 대회 ID'를 저장합니다.
  const [selectedEventId, setSelectedEventId] = useState("");
  const [showModal, setShowModal] = useState(false);

  // 결제 버튼을 눌렀을 때 실행되는 함수
  const handleCheckout = () => {
    if (selectedOption === "rent" && !selectedEventId) {
      alert("참가하실 마라톤 대회를 목록에서 선택해 주세요!");
      return;
    }
    setShowModal(true); // 팝업창 띄우기!
  };

  // 팝업창에 띄워줄 선택된 대회 이름 찾기
  const selectedEventName = marathonEvents.find(e => e.id === selectedEventId)?.name;

  return (
    <div className="py-12 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
        스토어
      </h1>
      
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* 대여 카드 */}
        <div className={`border-2 rounded-2xl p-8 bg-white transition cursor-pointer ${
          selectedOption === "rent" ? "border-blue-600 shadow-md ring-4 ring-blue-50" : "border-gray-200 hover:border-blue-300"
        }`} onClick={() => setSelectedOption("rent")}>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">팔찌 대여하기</h2>
          <p className="text-gray-600 mb-6">다가오는 마라톤 대회 일정에 맞춰 구간 기록 팔찌를 대여하세요.</p>
          <div className={`w-full font-bold py-3 rounded-xl text-center transition ${
            selectedOption === "rent" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"
          }`}>
            {selectedOption === "rent" ? "✓ 대여 선택됨" : "대여 선택하기"}
          </div>
        </div>

        {/* 구매 카드 */}
        <div className={`border-2 rounded-2xl p-8 bg-white transition cursor-pointer ${
          selectedOption === "buy" ? "border-gray-900 shadow-md ring-4 ring-gray-100" : "border-gray-200 hover:border-gray-300"
        }`} onClick={() => setSelectedOption("buy")}>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">기념품으로 구매</h2>
          <p className="text-gray-600 mb-6">나만의 완주 기록을 영구적으로 소장하고 싶다면 기기를 직접 구매해 보세요.</p>
          <div className={`w-full font-bold py-3 rounded-xl text-center transition ${
            selectedOption === "buy" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
          }`}>
            {selectedOption === "buy" ? "✓ 구매 선택됨" : "구매 선택하기"}
          </div>
        </div>
      </div>

      {/* 🚀 변경된 대여 상세 옵션 (대회 목록 선택 UI) */}
      {selectedOption === "rent" && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8 animate-fade-in">
          <h3 className="text-lg font-bold text-blue-900 mb-4">⏳ 대여 일정 설정</h3>
          
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">참가 예정 대회</label>
              {/* 날짜 입력칸 대신 Select(드롭다운) 태그를 사용합니다. */}
              <select 
                value={selectedEventId}
                onChange={(e) => setSelectedEventId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-gray-700 cursor-pointer"
              >
                <option value="">대회를 선택해 주세요</option>
                {marathonEvents.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.name} ({event.date})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex-none">
              <label className="block text-sm font-semibold text-gray-700 mb-2">대여 기간</label>
              <div className="flex items-center gap-4 bg-white border border-gray-300 rounded-xl px-4 py-2 w-fit h-[50px]">
                <button onClick={() => setRentDays(Math.max(3, rentDays - 1))} className="font-bold text-xl px-2 hover:text-blue-600">-</button>
                <span className="font-bold text-blue-600 w-8 text-center">{rentDays}일</span>
                <button onClick={() => setRentDays(rentDays + 1)} className="font-bold text-xl px-2 hover:text-blue-600">+</button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-blue-200 pt-4 flex justify-between items-center">
            <span className="font-medium text-gray-700">예상 결제 금액:</span>
            <span className="text-2xl font-extrabold text-blue-600">{(rentDays * 5000).toLocaleString()}원</span>
          </div>
        </div>
      )}

      {/* 구매 상세 옵션 (이전과 동일) */}
      {selectedOption === "buy" && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-8 animate-fade-in">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📦 구매 수량 설정</h3>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700 font-semibold">수량:</span>
            <div className="flex items-center gap-4 bg-white border border-gray-300 rounded-xl px-4 py-2 h-[50px]">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="font-bold text-xl px-2 hover:text-gray-600">-</button>
              <span className="font-bold text-gray-900 w-8 text-center">{quantity}개</span>
              <button onClick={() => setQuantity(quantity + 1)} className="font-bold text-xl px-2 hover:text-gray-600">+</button>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
            <span className="font-medium text-gray-700">총 상품 금액:</span>
            <span className="text-2xl font-extrabold text-gray-900">{(quantity * 89000).toLocaleString()}원</span>
          </div>
        </div>
      )}

      {/* 결제 버튼 */}
      {selectedOption !== "none" && (
        <button 
          onClick={handleCheckout}
          className="w-full bg-gray-900 text-white font-extrabold py-4 rounded-xl text-lg hover:bg-gray-800 transition shadow-lg hover:shadow-xl"
        >
          {selectedOption === "rent" ? "대여 예약하기" : "결제 진행하기"}
        </button>
      )}

      {/* 결제 완료 팝업 (Modal) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-fade-in">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              🎉
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">예약 완료!</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              {selectedOption === "rent" 
                ? <><span className="font-bold text-blue-600">{selectedEventName}</span><br/>대회 일정에 맞춰 {rentDays}일간 대여가 접수되었습니다. 대회에서 멋진 기록을 남기시길 응원합니다!</> 
                : `${quantity}개의 팔찌 구매가 완료되었습니다. 안전하게 배송해 드릴게요!`}
            </p>
            <button 
              onClick={() => setShowModal(false)}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition"
            >
              확인
            </button>
          </div>
        </div>
      )}

    </div>
  );
}