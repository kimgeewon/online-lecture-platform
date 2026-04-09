/**
 * CourseCard.js - 강의 카드 웹 컴포넌트
 *
 * 이 컴포넌트 강의 정보를 카드 형태로 표시합니다.
 * 강의 목록, 메인 페이지, 대시보드 등에서 사용됩니다.
 *
 * 사용 방법:
 * <course-card
 *  course-id="1"
 *  title="Javascript 기초"
 *  instructor="홍길동"
 *  thumbnail="https://..."
 *  price="49000"
 *  rating="4.6"
 *  student="1500"
 *  progress="50"
 *  show-progress="true"
 * ></corse-card>
 *
 * @module components/CourseCard
 */

import { formatPrice, renderStars, escapeHtml } from "../modules/util.js";

// ==========================================================================
// CourseCard 웹 컴포넌트 클래스
// ==========================================================================

class CourseCard extends HTMLElement {
 constructor() {
  super();

  // 강의 데이터 저장
  this._course = null;
  this._enrollment = null;
 }

 // 요소가 DOM에 추가될 때
 connectedCallback() {
  this.render();
 }

 // 관찰할 속성 목록 반환
 static get observedAttributes() {
  return [
   "course-id",
   "title",
   "instructor",
   "price",
   "rating",
   "students",
   "progess",
   "show-progress",
  ];
 }

 // 관찰 중인 속성이 변경될 때 호출
 attributeChangedCallback(name, oldValue, newValue) {
  if (oldValue !== newValue && this.isConnected) {
   this.render();
  }
 }

 /**
  * 강의 객체로 카드 데이터를 설정
  * 속성을 하나씩 설정하는 것보다 효율적입니다.
  *
  * @param {Object} course 강의 객체
  * @param {Object} enrollment 수강 정보 객체(선택)
  * @example
  * const card = document.createElement("course-card")
  * card.setCourse({
  *  id: 1,
  *  title: "Javascript 기초",
  *  instructor: "홍길동",
  *  thumbnail: "https://..."
  *  price: 49000,
  *  rating: 4.8,
  *  student: 1500,
  * })
  */
 setCourse(course, enrollment = null) {
  this._course = course;
  this._enrollment = enrollment;
  this.render();
 }

 // 컴포넌트의 HTML을 렌더링
 render() {
  const course = this._getCourseData();
  const enrollment = this._enrollment;

  if (!course.id) {
   this.innerHTML = `<div class="course-card-error">강의 정보를 불러올 수 없습니다.</div>`;
   return;
  }

  // 공용 렌더링 함수 사용
  this.innerHTML = renderCourseCard(course, enrollment);
 }

 /**
  * 강의 데이터를 객체 또는 속성에서 가져옵니다.
  *
  * @return {Object} 강의 데이터 객체
  */
 _getCourseData() {
  if (this._course) {
   return this._course;
  }

  return {
   id: this.getAttribute("course-id"),
   title: this.getAttribute("title") || "",
   instructor: this.getAttribute("instructor") || "",
   thumbnail: this.getAttribute("thumbnail") || "",
   price: this.getAttribute("price") || 0,
   rating: this.getAttribute("rating") || 0,
   students: this.getAttribute("students") || 0,
  };
 }
}

// ==========================================================================
// 유틸리티 함수
// ==========================================================================
export function renderCourseCard(course, enrollment = null) {
 const linkUrl = `course-detail.html?id=${course.id}`;

 return `
  <a href="${linkUrl}" class="course-card">
   <img
    src="${course.thumbnail || "https://picsum.photos/400/225?random=0"}"
    alt="${escapeHtml(course.title)}"
    class="course-card-thumbnail"
   />
   <div class="course-card-content">
    <h3 class="course-card-title">${escapeHtml(course.title)}</h3>
    <p class="course-card-instructor">${escapeHtml(course.instructor)}</p>
    <div class="course-card-meta">
     <div class="course-card-rating">
      ${renderStars(course.rating)}
      <span>${course.rating}</span>
     </div>
     <span class="course-card-students">${course.students.toLocaleString()}명</span>
    </div>
    <div class="course-card-price">${formatPrice(course.price)}</div>
   </div>
   </a>
 `;
}

/**
 * 강의 목록을 HTML 문자열로 변환
 *
 * @param {Array<Object>} courses 강의 객체 배열
 * @return {string} HTML 문자열
 */
export function renderCourseCards(courses) {
 return courses.map((course) => renderCourseCard(course)).join("");
}

/**
 * 강의 목록을 Swiper 슬라이드 형태의 HTML 문자열로 변환
 *
 * @param {Array<Object>} courses 강의 객체 배열
 * @return {string} HTML 문자열 (swiper-slide로 감싸진)
 */
export function renderCourseCardsAsSlides(courses) {
 return courses
  .map(
   (course) => `
    <div class="swiper-slide">
     ${renderCourseCard(course)}
    </div>
 `,
  )
  .join("");
}

customElements.define("course-card", CourseCard);
