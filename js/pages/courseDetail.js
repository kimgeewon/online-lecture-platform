/**
 * courseDetail.js 강의 상세 페이지 (course-detail.html) 모듈
 *
 * 이 모듈은 강의 상세 페이지의 기능을 담당
 * - 강의 정보 표시
 * - 커리큘럼 표시
 * - 수강 신청 처리
 * - 후기 작성 및 표시
 *
 * @module courseDetail
 */

import {
 getCourseById,
 getCurrentUser,
 getEnrollment,
} from "../modules/storage.js";
import {
 formatDuration,
 formatPrice,
 getQueryParam,
 renderStars,
} from "../modules/util.js";

// 상태 관리 ===============================================
/** @type {Object|null} 현재 강의 데이터 */
let currentCourse = null;

/** @type {Object|null} 현재 수강 정보 */
let currentEnrollment = null;

// 강의 로드 함수 ===============================================
/**
 * URL 파라미터에서 강의 ID를 읽어 강의 정보를 로드
 *
 * @returns {boolean} 로드 성공 여부
 */
function loadCourse() {
 const courseId = parseInt(getQueryParam("id"));

 // 상태 초기화
 currentCourse = null;
 currentEnrollment = null;

 if (!courseId) return;

 currentCourse = getCourseById(courseId);

 if (!currentCourse) return;

 // 수강 정보 확인 (로그인 상태일 때만)
 const currentUser = getCurrentUser();
 if (currentUser) {
  currentEnrollment = getEnrollment(currentUser.id, courseId);
 }

 return true;
}

// 렌더링 함수 ==========================================================
/**
 * 강의 상세 정보를 렌더링합니다.
 */
export function renderCourseDetail() {
 const container = document.querySelector("#courseDetailContent");
 if (!container || !currentCourse) return;

 // null 과 undefined 모두 체크 (비로그인 시 null, 미수강 시 undefined)
 const isEnrolled = currentEnrollment != null;

 container.innerHTML = `
  <nav class="breadcrumb">
      <a href="courses.html" class="breadcrumb-link">
       <i class="fa-solid fa-chevron-left"></i>
       강의 목록
      </a>
     </nav>
     <div class="course-detail-header">
      <!-- 썸네일 -->
      <div class="course-detail-thumbnail">
       <img src="${currentCourse.thumbnail}" alt="${currentCourse.title}" />
      </div>
      <!-- 강의 정보 -->
      <div class="course-detail-info">
       <h1>${currentCourse.title}</h1>
       <p class="course-instructor">강사: ${currentCourse.instructor}</p>

       <div class="course-meta">
        <div class="course-rating">
         ${renderStars(currentCourse.rating)}
         <span>${currentCourse.rating}</span>
         <span class="course-reviews">(${currentCourse.reviews}개 후기)</span>
        </div>
        <div class="course-students">${currentCourse.students.toLocaleString()}명 수강</div>
       </div>

       <div class="course-price">${formatPrice(currentCourse.price)}</div>

       <div class="course-actions">
        <div class="purchase-buttons">
         <a href="course-player.html" class="btn btn-primary" id="enrollBtn">수강 하기</a>
        </div>
       </div>
      </div>
     </div>

     <div class="course-detail-body">
      <!-- 강의 소개 -->
      <div class="course-description">
       <h2>강의 소개</h2>
       <p>${currentCourse.description}</p>
      </div>
      <!-- 커리큘럼 -->
      <div class="course-curriculum">
       <h2>커리큘럼</h2>
       <div class="curriculum-content">
        ${renderCurriculum()}
       </div>
      </div>
     </div>
 `;
}

/**
 * 커리큘럼을 렌더링
 * @returns {string} HTML 문자열
 */
function renderCurriculum() {
 if (!currentCourse.curriculum || currentCourse.curriculum.length === 0) {
  return `<h3>커리큘럼 정보가 없습니다.</h3>`;
 }

 let curriculumHtml = "";

 for (const section of currentCourse.curriculum) {
  curriculumHtml += `
   <div class="curriculum-section">
    <h3>${section.title}</h3>
    <ul class="curriculum-lessons">
  `;

  for (const lesson of section.lessons) {
   curriculumHtml += `
    <li class="curriculum-lesson">
     <span class="lesson-icon">
      <i class="fa-solid fa-play"></i>
     </span>
     <span class="lesson-title">${lesson.title}</span>
     <span class="lesson-duration">${formatDuration(lesson.duration)}</span>
    </li>
   `;
  }

  curriculumHtml += `</ul></div>`;
 }

 return curriculumHtml;
}

// 페이지 초기화 =======================================================
export function initCourseDetailPage() {
 if (loadCourse()) {
  renderCourseDetail();
 }
}
