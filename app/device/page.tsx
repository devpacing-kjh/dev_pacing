// src/app/device/page.tsx
"use client";

import { useState } from "react";

export default function DeviceSettingsPage() {
  const [ttsTone, setTtsTone] = useState("energetic");
  const [useOpeningAnim, setUseOpeningAnim] = useState(true);
  const [volume, setVolume] = useState(80);

  return (
    <div className="py-12 px-6 max-w-4xl mx-auto">
      {/* 상단 헤더 & 연결 상태 */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">내 기기 관리</h1>
          <p className="text-gray-500">마라톤 팔찌의 하드웨어 설정과 음성 안내를 커스텀하세요.</p>
        </div>
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 px-5 py-2.5 rounded-full shadow-sm">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-bold text-green-700">Runner-BR-82A4 연결됨</span>
          <span className="text-xs text-green-600 ml-2 border-l border-green-200 pl-3">배터리 84%</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* 1. TTS(음성 안내) 커스텀 패널 */}
        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl">🎙️</div>
            <h2 className="text-xl font-bold text-gray-900">TTS 음성 안내 설정</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">목소리 톤 (Tone)</label>
              <select 
                value={ttsTone} 
                onChange={(e) => setTtsTone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 bg-gray-50 font-medium"
              >
                <option value="energetic">🔥 열정적인 페이스메이커 (기본)</option>
                <option value="calm">💧 차분하고 안정적인 코치</option>
                <option value="clear">✨ 또렷한 기계음 (아나운서 톤)</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-semibold text-gray-700">안내 볼륨</label>
                <span className="text-sm font-bold text-blue-600">{volume}%</span>
              </div>
              <input 
                type="range" min="0" max="100" value={volume} 
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <button className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition flex items-center justify-center gap-2">
              ▶️ 현재 목소리 미리듣기
            </button>
          </div>
        </div>

        {/* 2. 하드웨어 동작 설정 패널 */}
        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl">⚙️</div>
            <h2 className="text-xl font-bold text-gray-900">하드웨어 및 센서 제어</h2>
          </div>

          <div className="space-y-6">
            {/* 오프닝 애니메이션 & 시작 감지 토글 */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div>
                <p className="font-bold text-gray-900">오프닝 애니메이션 활성화</p>
                <p className="text-xs text-gray-500 mt-1">기기 부팅 시 LCD에 애니메이션 출력</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={useOpeningAnim} onChange={() => setUseOpeningAnim(!useOpeningAnim)} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div>
                <p className="font-bold text-gray-900">출발선 감지(Start) 방식</p>
                <p className="text-xs text-gray-500 mt-1">송신기 자동 인식 전 대기 모드 최적화</p>
              </div>
              <button className="text-xs font-bold bg-white border border-gray-300 px-3 py-1.5 rounded-lg hover:bg-gray-100">
                방식 변경
              </button>
            </div>
            
            <div className="pt-4 border-t border-gray-100 text-center">
              <button className="text-sm font-bold text-blue-600 hover:text-blue-800 underline underline-offset-4">
                기기 펌웨어 업데이트 확인
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* 하단 저장 버튼 */}
      <div className="mt-10 flex justify-end">
        <button className="bg-gray-900 text-white font-bold px-10 py-4 rounded-xl hover:bg-gray-800 transition shadow-md hover:shadow-lg">
          기기에 설정 동기화 (Sync)
        </button>
      </div>

    </div>
  );
}