/**
 * main.js - 메인 페이지 (index.html) 모듈
 *
 * 이 모듈은 메인 페이지의 기능을 담당합니다:
 * - 인기 강의 목록 렌더링
 * - 신규 강의 목록 렌더링
 * - 히어로 캐러셀 초기화
 * - 카테고리 카드 클릭 이벤트
 *
 * @module main
 */

import { loadCoursesData } from "../modules/api.js";
import { renderCourseCardsAsSlides } from "../components/CourseCard.js";

/**
 * 인기 강의 섹션을 렌더링
 */
export async function renderPopularCourses() {
 const container = document.querySelector("#popularCourses");
 if (!container) return;

 const popularCourses = await loadCoursesData();

 container.innerHTML = renderCourseCardsAsSlides(popularCourses);
}

/**
 * 히어로 섹션 Swiper 초기화
 */
export function initHeroSwiper() {
 const heroSwiper = new Swiper(".hero-swiper", {
  loop: true,
  autoplay: {
   delay: 2500,
   disableOnInteraction: false,
  },
  pagination: {
   el: ".custom-pagination",
   type: "fraction",
   renderFraction: function (currentClass, totalClass) {
    return `   
    <span class="current ${currentClass}"></span>
    <span>/</span>
    <span class="total ${totalClass}"></span>
   `;
   },
  },
  navigation: {
   nextEl: ".hero-carousel .next-btn",
   prevEl: ".hero-carousel .prev-btn",
  },
 });

 // swiper 재생/일시정지 버튼
 const playPauseBtn = document.querySelector(".play-pause");
 let isPlaying = true;

 playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
   heroSwiper.autoplay.stop();
   playPauseBtn.innerHTML = `<i class="fa-solid fa-play"></i>`;
   isPlaying = false;
  } else {
   heroSwiper.autoplay.start();
   playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`;
   isPlaying = true;
  }
 });
}

/**
 * 인기 강의 섹션 Swiper 초기화
 */
export function initPopularCoursesSwiper() {
 const popularSwiper = new Swiper("#popularCoursesSwiper", {
  slidesPerView: 1.2,
  spaceBetween: 16,
  navigation: {
   nextEl: ".popular-next",
   prevEl: ".popular-prev",
  },
  breakpoints: {
   480: {
    slidesPerView: 2.3,
    spaceBetween: 16,
   },
   768: {
    slidesPerView: 3,
    spaceBetween: 20,
   },
   1024: {
    slidesPerView: 4,
    spaceBetween: 24,
   },
  },
 });
}

/**
 * 신규 강의 섹션 Swiper 초기화
 */
export function initNewCoursesSwiper() {}

/**
 * Swiper 라이브러리 로딩 대기
 * @param {number} timeout 최대 대기 시간 (밀리초)
 * @returns {Promise<void>}
 */
function waitForSwiper(timeout = 5000) {
 return new Promise((resolve, reject) => {
  // 이미 로드되어 있으면 바로 resolve
  if (typeof Swiper !== "undefined") {
   resolve();
   return;
  }

  // 주기적으로 확인
  const startTime = Date.now();
  const checkInterval = setInterval(() => {
   if (typeof Swiper !== "undefined") {
    clearInterval(checkInterval);
    resolve();
   } else if (Date.now() - startTime > timeout) {
    clearInterval(checkInterval);
    reject(new Error("Swiper 라이브러 로딩 타임아웃"));
   }
  }, 100);
 });
}

// ===================================================================================
// 페이지 초기화
// ===================================================================================

/**
 * 메인 페이지를 초기화합니다.
 */
export async function initMainPage() {
 try {
  await waitForSwiper();

  // 인기 강의 목록 렌더링
  await renderPopularCourses();

  // DOM layout 계산 완료 대기 (중요)
  await new Promise(requestAnimationFrame);

  // hero section swiper 초기화
  initHeroSwiper();

  // 인기 강의 섹션 swiper 초기화
  initPopularCoursesSwiper();
 } catch (error) {
  console.error(error, "스와이퍼 초기화 실패");
 }
}
