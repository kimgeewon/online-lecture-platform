/**
 * storage.js - 로컬 스토리지 및 세션 스토리지 관리 모듈
 *
 * 이 모듈은 브라우저의 localStorage와 sessionStorage를 추상화하여
 * 강의, 수강 정보, 사용자 데이터를 관리하는 함수들을 제공
 *
 * @module storage
 */

// ==================================================================
// 상수 정의 (스토리지 키)
// ==================================================================

/** @constant {string} 강의 데이터 저장 키 */
const COURSES_KEY = "courses";

/** @constant {string} 수강 정보 저장 키 */
const ENROLLMENTS_KEY = "enrollments";

/** @constant {string} 사용자 목록 저장 키 */
const USERS_KEY = "users";

/** @constant {string} 후기 데이터 저장 키 */
const REVIEWS_KEY = "reviews";

/** @constant {string} 현재 로그인 사용자 저장 키 (세션) */
const CURRENT_USER_KEY = "currentUser";

/** @constant {string} 최근 검색어 저장 키 */
const RECENT_SEARCHES_KEY = "recentSearches";

/** @constant {string} 장바구니 저장 키 */
const CART_KEY = "cart";

/** @constant {string} 주문 내역 저장 키 */
const ORDERS_KEY = "orders";

// ==================================================================
// 유틸리티 함수
// ==================================================================

/**
 * localStorage에서 JSON 데이터를 가져옴
 *
 * @param {string} key - 스토리지 키
 * @param {*} defaultValue - 파싱 실패 시 반환할 기본값
 * @return {*} - 파싱된 데이터 또는 기본값
 */
function getFromStorage(key, defaultValue = null) {
 try {
  const item = localStorage.getItem(key);

  return item ? JSON.parse(item) : defaultValue;
 } catch (error) {
  console.error(error, `${key} 데이터 파싱 실패`);
 }
}

/**
 * localStorage에 JSON 데이터를 저장
 *
 * @param {*} key - 스토리지 키
 * @param {*} value - 저장할 데이터
 */
function setToStorage(key, value) {
 try {
  localStorage.setItem(key, JSON.stringify(value));
 } catch (error) {
  console.error(error, `${key} 데이터 저장 실패`);
 }
}

// ==================================================================
// 강의 데이터 관련 함수
// ==================================================================
/**
 * 모든 강의 목록을 가져옵니다.
 *
 * @returns {Array<Object>} 강의 객체 배열
 * @example
 * const courses = getCourses();
 * console.log(courses[0].title); // "Javascript 기초부터 실전까지"
 */
export function getCourses() {
 return getFromStorage(COURSES_KEY, []);
}

/**
 * 강의 목록을 저장합니다.
 *
 * @param {Array<Object>} courses 저장할 강의 배열
 */

export function saveCourses(courses) {
 setToStorage(COURSES_KEY, courses);
}

/**
 * ID로 특정 강의를 찾습니다.
 *
 * @param {number} courseId 찾을 강의 ID
 * @returns {Object|undefined} 강의 객체 또는 undefined
 */
export function getCourseById(courseId) {
 const courses = getCourses();
 return courses.find((course) => course.id === courseId);
}

// ==================================================================
// 수강 정보 관련 함수
// ==================================================================

/**
 * 모든 수강 정보를 가져옵니다.
 *
 * @returns {Array<Object>} 수강 정보 객체 배열
 */
export function getEnrollments() {
 return getFromStorage(ENROLLMENTS_KEY, []);
}

/**
 * 수강 정보 목록을 저장합니다.
 *
 * @param {Array<Object>} enrollments 저장할 수강 정보 배열
 */
export function saveEnrollments(enrollments) {
 setToStorage(ENROLLMENTS_KEY, enrollments);
}

/**
 * 특정 사용자의 특정 강의 수강 정보를 가져옵니다.
 *
 * @param {number} userId 사용자 ID
 * @param {number} courseId 강의 ID
 * @returns {Object|undefined} 수강 정보 객체 또는 undefined
 * @example
 * const enrollment = getEnrollment(1, 2);
 * if(enrollment){
 *  console.log(enlloment)
 * }
 */
export function getEnrollment(userId, courseId) {
 const enrollments = getEnrollments();
 return enrollments.find(
  (enrollment) =>
   enrollment.userId === userId && enrollment.courseId === courseId,
 );
}

/**
 * 수강 정보를 저장하거나 업데이트합니다.
 * 이미 존재하는 수강 정보면 업데이트하고, 없으면 새로 추가합니다.
 *
 * @param {Object} enrollment 저장할 수강 정보 객체
 * @param {number} enrollment.userId 사용자 ID
 * @param {number} enrollment.courseId 강의 ID
 * @param {number} enrollment.courseId 강의 ID
 */
export function saveEnrollment(enrollment) {
 const enrollments = getEnrollments();
 const index = enrollments.findIndex(
  (e) => e.userId === enrollment.userId && e.courseId === enrollment.courseId,
 );

 if (index >= 0) {
  // 기존 수강 정보 업데이트
  enrollments[index] = enrollment;
 } else {
  // 새로운 수강 정보 추가
  enrollments.push(enrollment);
 }

 saveEnrollments(enrollments);
}

/**
 * 새로운 수강 등록 정보를 생성합니다.
 *
 * @param {number} userId 사용자 ID
 * @param {number} courseId 강의 ID
 * @returns {Object} 생성된 수강 정보 객체
 */
export function createEnrollment(userId, courseId) {
 return {
  userId,
  courseId,
  progress: 0,
  completedLessons: [],
  enrolledAt: new Date().toLocaleString(),
  lastAccesdAt: new Date().toLocaleString(),
  videoProgress: {},
  totalStudyTime: 0,
 };
}

// ==================================================================
// 비디오 재생 위치 관련 함수
// ==================================================================

// ==================================================================
// 학습 시간 관련 함수
// ==================================================================

// ==================================================================
// 사용자 데이터 관련 함수
// ==================================================================
/**
 * 현재 로그인한 사용자 정보를 가져옴
 * 세션 스토리지에서 가져오므로 브라우저 탭을 닫으면 사라집니다.
 *
 * @return {Object|null} 사용자 객체 또는 null
 */
export function getCurrentUser() {
 try {
  const user = sessionStorage.getItem(CURRENT_USER_KEY);

  return user ? JSON.parse(user) : null;
 } catch (error) {
  console.error(error, "현재 사용자 정보 파싱 실패!");
  return null;
 }
}

/**
 * 현재 로그인한 사용자 정보를 설정
 * null을 전달하면 로그아웃 처리됩니다.
 *
 * @param {Object|null} user
 */
export function setCurrentUser(user) {
 if (user) {
  sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
 } else {
  sessionStorage.removeItem(CURRENT_USER_KEY);
 }
}

/**
 * 모든 사용자 목록을 가져옴
 *
 * @return {Array<Object>} 사용자 객체 배열
 */
export function getUsers() {
 return getFromStorage(USERS_KEY, []);
}

/**
 * 사용자 목록을 저장
 *
 * @param {Array<Object>} users - 저장할 사용자 배열
 */
export function saveUsers(users) {
 setToStorage(USERS_KEY, users);
}

/**
 *
 *
 * @param {string} email
 * @return {Object|undefined} - 사용자 객체 또는 undefined
 */
export function getUserByEmail(email) {
 const users = getUsers();

 return users.find((user) => user.email === email);
}

// ===============================================================
// 검색 관련 함수
// ===============================================================

/**
 * 최근 검색어 목록을 가져옵니다.
 *
 * @return {Array<string>} 최근 검색어 배열
 */
export function getRecentSearches() {
 return getFromStorage(RECENT_SEARCHES_KEY, []);
}

/**
 * 검색어를 최근 검색어 목록에 추가합니다.
 * 중복 검색어는 맨 앞으로 이동하고, 최대 5개까지만 유지합니다.
 *
 * @param {string} query - 추가할 검색어
 */

export function addRecentSearch(query) {
 let recent = getRecentSearches();

 // 중복 제거 후 맨 앞에 추가
 recent = recent.filter((q) => q !== query);
 recent.unshift(query);

 // 최대 5개까지만 유지
 recent = recent.slice(0, 5);

 setToStorage(RECENT_SEARCHES_KEY, recent);
}

/**
 * 모든 최근 검색어를 삭제합니다.
 */
export function clearRecentSearches() {
 localStorage.removeItem(RECENT_SEARCHES_KEY);
}
