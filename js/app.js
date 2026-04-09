/**
 * app.js - 애플리케이션 진입점 모듈
 *
 * 이 모듈은 애플리케이션의 메인 진입점입니다.
 * 각 페이지에 필요한 모듈을 로드하고 초기화합니다.
 *
 * 사용 방법:
 * HTML 파일에서 다음과 같이 로드합니다:
 * <script type="module" src="js/app.js" data-page="페이지 속성"></script>
 *
 * data-page 속성 값:
 * - main: 메인 페이지 (index.html)
 * - courses: 강의 목록 페이지 (courses.html)
 * - course-detail: 강의 상세 페이지 (course-detail.html)
 * - course-player: 강의 플레이어 페이지 (course-player.html)
 * - dashboard: 대시보드 페이지 (dashboard.html)
 * - login: 로그인 페이지 (login.html)
 * - signup: 회원가입 페이지 (signup.html)
 * - profile: 프로필 페이지 (profile.html)
 * - cart: 장바구니 페이지 (cart.html)
 * - checkout: 결제 페이지 (checkout.html)
 * - orders: 거래 내역 페이지 (orders.html)
 *
 * @module app
 */

// 컴포넌트 임포트
import "./components/AppHeader.js";

// 모듈 임포트
import { initializeData } from "./modules/api.js";

// ============================================================
// 페이지 초기화 함수
// ============================================================

async function initializePage(pageName) {
 try {
  switch (pageName) {
   case "main": {
    const { initMainPage } = await import("./pages/main.js");
    initMainPage();
    break;
   }

   case "courses": {
    break;
   }

   case "course-detail": {
    const { initCourseDetailPage } = await import("./pages/courseDetail.js");
    initCourseDetailPage();
    break;
   }

   case "course-player": {
    break;
   }

   case "dashboard": {
    break;
   }

   case "login":
   case "signup": {
    const { initAuthPage } = await import("./pages/auth.js");
    initAuthPage();
    break;
   }

   case "profile": {
    break;
   }

   case "cart": {
    break;
   }

   case "checkout": {
    break;
   }

   case "orders": {
    break;
   }
   default:
    console.warn("알 수 없는 페이지");
  }
 } catch (error) {
  console.error(error, `${pageName} 초기화 실패`);
 }
}

function detectCurrentPage() {
 // data-page 속성에서 페이지 이름 가져오기
 const script = document.querySelector("script[data-page]");
 if (script) {
  return script.dataset.page;
 }
}

// ==============================================================
// 애플리케이션 초기화
// ==============================================================

async function initializeApp() {
 try {
  // 1. 데이터 초기화 (JSON에서 localStorage로 로드)
  await initializeData();

  // 2. 임시 링크 (href=#) 처리 설정

  // 3. 현재 페이지 감지
  const currentPage = detectCurrentPage();

  // 4. 페이지별 초기화
  await initializePage(currentPage);

  console.log("App 초기화!");
 } catch (error) {
  console.error(error, "App 초기화 실패");
 }
}

window.addEventListener("load", initializeApp);
