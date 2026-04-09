/**
 * api.js - 데이터 API 모듈
 *
 * 이 모듈은 JSON 파일에서 초기 데이터를 로드하고,
 * 로컬 스토리지와 연동하여 데이터를 관리함
 * 실제 서버 API가 있다면 이 모듈에서 fetch 호출을 관리하면 됨
 *
 * @module api
 */

import { getCourses, getUsers, saveCourses, saveUsers } from "./storage.js";

// ================================================================
// 상수 정의
// ================================================================

/** @constant {string} 강의 데이터 JSON 파일 경로 */
const COURSES_DATA_PATH = "data/courses.json";

/** @constant {string} 사용자 데이터 JSON 파일 경로 */
const USERS_DATA_PATH = "data/users.json";

/** @constant {boolean} 데이터 초기화 완료 여부 */
let isInitialized = false;

// ================================================================
// 데이터 로드 함수
// ================================================================

/**
 * JSON 파일에서 데이터를 비동기적으로 로드
 *
 * @param {string} path
 * @return {Promise<*>}
 */
async function fetchJSON(path) {
 try {
  const response = await fetch(path);

  return response.json();
 } catch (error) {
  console.error(error);
 }
}

/**
 * 강의 데이터를 JSON 파일에서 로드
 * JSON 파일의 데이터가 더 많으면 업데이트
 *
 * @return {Promise<Array>} 강의 데이터 배열
 */
export async function loadCoursesData() {
 try {
  const jsonCourses = await fetchJSON(COURSES_DATA_PATH);
  const existingCourse = getCourses();

  // JSON 데이터가 더 많거나, localStorage가 비어있으면 업데이트
  if (
   jsonCourses.length > existingCourse.length ||
   existingCourse.length === 0
  ) {
   saveCourses(jsonCourses);
   return jsonCourses;
  }

  return existingCourse;
 } catch (error) {
  console.error(error, "강의 데이터 로드 실패");
 }
}

/**
 * 사용자 데이터를 JSON 파일에서 로드
 * JSON 데이터가 더 많거나, localStorage가 비어있으면 업데이트
 *
 * @return {Promise<Array>} 사용자 데이터 배열
 */
async function loadUsersData() {
 try {
  const jsonUsers = await fetchJSON(USERS_DATA_PATH);
  const existingUsers = getUsers();

  if (jsonUsers.length > existingUsers.length || existingUsers.length === 0) {
   saveUsers(jsonUsers);
   return jsonUsers;
  }

  return existingUsers;
 } catch (error) {
  console.error(error);
 }
}

// ================================================================
// 데이터 초기화 함수
// ================================================================

/**
 * 애플리케이션 시작 시 필요한 모든 초기 데이터를 로드합니다.
 * 이 함수는 앱 시작 시 한 번만 호출되어야 합니다.
 *
 * @returns {Promise<Object>} 로드된 데이터 객체 {course, users}
 */
export async function initializeData() {
 // 이미 초기화 되었으면 건너뛰기
 if (isInitialized) {
  return {
   courses: getCourses(),
   users: getUsers(),
  };
 }

 try {
  const [courses, users] = await Promise.all([
   loadCoursesData(),
   loadUsersData(),
  ]);

  // 기존 데이터의 썸네일 업데이트

  isInitialized = true;

  return { courses, users };
 } catch (error) {
  console.error(error, "API 데이터 초기화 실패");
 }
}
