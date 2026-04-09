/**
 * utils.js - 공용 유틸리티 함수
 *
 * - 이 모듈은 여러 페이지에서 공통으로 사용되는 유틸리티 함수들을 제공
 * - 포맷팅, 변환, UI 헬퍼 함수 등이 포함되어 있습니다.
 *
 * @module utils
 */

// ===================================================================
// 문자열 처리 함수
// ===================================================================

/**
 * 문자열의 HTML 특수문자를 이스케이프하여 XSS 공격을 방지 *
 *
 * @param {string} text - 이스케이프할 문자열
 * @returns {string} - 이스케이프된 문자열
 * @example
 * escapeHtml('<script>alert("xss")</script>');
 * "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
 */

export function escapeHtml(text) {
 if (typeof text !== "string") {
  return text;
 }

 const div = document.createElement("div");
 div.textContent = text;
 return div.innerHTML;
}

// ===================================================================
// 별점 렌더링 함수
// ===================================================================

/**
 * 평점을 별 아이콘 HTML 문자열로 변환합니다.
 * 꽉 찬 별, 반 별을 렌더링합니다.
 *
 * @param {number} rating 평점 (0 - 5)
 * @returns {string} 별 아이콘 HTML 문자열
 * @example
 * renderStars(4.5); 4개 채워진 별 + 1개 반 별의 HTML 문자열
 */
export function renderStars(rating) {
 const fullStars = Math.floor(rating); // 꽉 찬 별 개수
 const hasHalfStar = rating % 1 >= 0.5; // 반 별 여부
 let html = "";

 // 꽉 찬 별 추가
 for (let i = 0; i < fullStars; i++) {
  html += `
  <span class="star filled">
   <i class="fa-solid fa-star"></i>
  </span>`;
 }

 // 반 별 추가
 if (hasHalfStar) {
  html += `
   <span class="star half">
    <i class="fa-solid fa-star-half"></i>
   </span>`;
 }

 return html;
}

// ===================================================================
// 가격 포맷팅 함수
// ===================================================================

/**
 * 숫자 가격을 한국 원화 형식 문자열로 변환
 * 0원인 경우 "무료"를 반환합니다.
 *
 * @param {number} price 변환할 가격 (원)
 * @returns {string} 포맷된 가격 문자열
 * @example
 * formatPrice(49000); // "₩49,000"
 * formatPrice(0); // "무료"
 */
export function formatPrice(price) {
 if (price === 0) {
  return "무료";
 }

 return `₩${price.toLocaleString("ko-KR")}원`;
}

// ===================================================================
// 시간/재생시간 포맷팅 함수
// ===================================================================
/**
 * 초 단위 시간을 "x시간 y분" 형식으로 변환
 * 1시간 미만인 경우 "y분" 형식으로 반환
 *
 * @param {number} seconds 변환할 시간 (초)
 * @returns {string} 포맷된 시간 문자열
 * @example
 * formatDuration(3661); // 1시간 1분
 * formatDuration(1800); // 30분
 * formatDuration(90); // 1분
 */
export function formatDuration(seconds) {
 const hours = Math.floor(seconds / 3600);
 const minutes = Math.floor((seconds % 3600) / 60);

 if (hours > 0) {
  return `${hours}시간 ${minutes}분`;
 }

 return `${minutes}분`;
}

// ===================================================================
// URL 파라미터 관련 함수
// ===================================================================

/**
 * @param {string} name 파라미터 이름
 * @returns {string|null} 파라미터 값 또는 null
 */
export function getQueryParam(name) {
 const urlParams = new URLSearchParams(window.location.search);
 return urlParams.get(name);
}
