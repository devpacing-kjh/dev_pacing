"use client"; // Next.js에게 이 페이지는 버튼 클릭 등 인터랙션이 있는 페이지라고 알려주는 명령어입니다.

import { useState } from "react";

export default function ShopPage() {
  // 현재 사용자가 선택한 모드 (none: 선택안함, rent: 대여, buy: 구매)
  const [selectedOption, setSelectedOption] = useState<"none" | "rent" | "buy">("none");
  
  // 대여 기간 (기본값 3일)
  const [rentDays, setRentDays] = useState(3);
  
  // 구매 수량 (기본값 1개)
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="py-12 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
        스토어
      </h1>
      
      {/* 상품 선택 카드 레이아웃 */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* 대여 상품 카드 */}
        <div className={`border-2 rounded-2xl p-8 bg-white shadow-sm transition ${
          selectedOption === "rent" ? "border-blue-600 ring-4 ring-blue-50" : "border-gray-200"
        }`}>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">팔찌 대여하기</h2>
          <p className="text-gray-600 mb-6">
            다가오는 마라톤 대회 일정에 맞춰 구간 기록 팔찌와 1km 송신기 세트를 대여하세요.
          </p>
          <button 
            onClick={() => setSelectedOption("rent")}
            className={`w-full font-bold py-3 rounded-xl transition ${
              selectedOption === "rent" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            {selectedOption === "rent" ? "대여 선택됨" : "대여하기 선택"}
          </button>
        </div>

        {/* 구매 상품 카드 */}
        <div className={`border-2 rounded-2xl p-8 bg-white shadow-sm transition ${
          selectedOption === "buy" ? "border-gray-900 ring-4 ring-gray-100" : "border-gray-200"
        }`}>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">기념품으로 구매</h2>
          <p className="text-gray-600 mb-6">
            나만의 마라톤 완주 기록을 영구적으로 소장하고 싶다면 기기를 직접 구매해 보세요.
          </p>
          <button 
            onClick={() => setSelectedOption("buy")}
            className={`w-full font-bold py-3 rounded-xl transition ${
              selectedOption === "buy" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            {selectedOption === "buy" ? "구매 선택됨" : "구매하기 선택"}
          </button>
        </div>
      </div>

      {/* 2단계: 사용자의 선택에 따라 동적으로 변하는 하단 상세 옵션 영역 */}
      {selectedOption === "rent" && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-sm animate-fade-in">
          <h3 className="text-lg font-bold text-blue-900 mb-4">⏳ 대여 옵션 설정</h3>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700">대여 기간:</span>
            <button 
              onClick={() => setRentDays(Math.max(3, rentDays - 1))}
              className="bg-white border border-gray-300 w-8 h-8 rounded-full flex items-center justify-center font-bold"
            >
              -
            </button>
            <span className="text-xl font-bold text-blue-600 w-12 text-center">{rentDays}일</span>
            <button 
              onClick={() => setRentDays(rentDays + 1)}
              className="bg-white border border-gray-300 w-8 h-8 rounded-full flex items-center justify-center font-bold"
            >
              +
            </button>
            <span className="text-sm text-gray-500">(최소 3일부터 대여 가능)</span>
          </div>
          <div className="border-t border-blue-200 pt-4 flex justify-between items-center">
            <span className="font-medium text-gray-700">예상 결제 금액:</span>
            <span className="text-2xl font-extrabold text-blue-600">{(rentDays * 5000).toLocaleString()}원</span>
          </div>
        </div>
      )}

      {selectedOption === "buy" && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📦 구매 수량 설정</h3>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700">수량:</span>
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="bg-white border border-gray-300 w-8 h-8 rounded-full flex items-center justify-center font-bold"
            >
              -
            </button>
            <span className="text-xl font-bold text-gray-900 w-12 text-center">{quantity}개</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="bg-white border border-gray-300 w-8 h-8 rounded-full flex items-center justify-center font-bold"
            >
              +
            </button>
          </div>
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
            <span className="font-medium text-gray-700">총 상품 금액:</span>
            <span className="text-2xl font-extrabold text-gray-900">{(quantity * 89000).toLocaleString()}원</span>
          </div>
        </div>
      )}
    </div>
  );
}