/**
 * AppHeader.js - 공통 헤더 웹 컴포넌트
 *
 * 이 컴포넌트 모든 페이지에서 공통으로 사용되는 헤더를 제공
 * 로고, 검색창, 사용자 메뉴를 포함
 *
 * 사용 방법:
 * <app-header></app-header>
 *
 * 속성:
 * - show-search: 검색창 표시 여부 (기본값: true)
 * - show-auth-link: 인증 버튼 타입 ("login" | "signup" | "both" | "none")
 *
 * @module AppHeader
 */

import {
 addRecentSearch,
 clearRecentSearches,
 getCurrentUser,
 getRecentSearches,
 setCurrentUser,
} from "../modules/storage.js";
import { escapeHtml } from "../modules/util.js";

class AppHeader extends HTMLElement {
 // 컴포넌트 생성자
 // 초기 상태를 설정
 constructor() {
  super();

  // 상태 관리
  this._currentUser = null;
  this._isDropdownOpen = false;
  this._isUserDropdownOpen = false;

  // 이벤트 핸들러 바인딩 (이벤트 제거 시 참조 유지)
  this._handleDocumenutClick = this._handleDocumenutClick.bind(this);
 }

 // ===============================================================
 // 렌더링 메서드
 // ===============================================================

 /**
  * 컴포넌트의 HTML을 렌더링합니다.
  */
 render() {
  const showSearch = this.getAttribute("show-search") !== "false";
  const authLinkType = this.getAttribute("show-auth-link") || "default";

  this.innerHTML = `
   <header class="header">
    <div class="inner">
     ${this._renderLogo()}
     ${showSearch ? this._renderSearchBox() : `<div class="header-center"></div>`}
     ${this._renderActions(authLinkType)}
    </div>      
   </header>
  `;
 }

 /**
  * 로고 영역을 렌더링
  *
  * @return {string} 로고 HTML
  */
 _renderLogo() {
  return `
   <!-- 로고 -->
   <div class="logo">
    <a href="index.html">
     <img src="assets/images/logo.png" alt="헤더 로고" />
    </a>
   </div>
  `;
 }

 /**
  * 검색창 영역을 렌더링
  *
  * @returns {string} 검색창 HTML
  */
 _renderSearchBox() {
  return `
   <!-- 검색 바 -->
     <div class="header-center">
      <div class="search-box">
       <label class="sr-only" for="searchInput">강의 검색</label>
       <input id="searchInput" type="text" placeholder="강의를 검색해보세요!" autocomplete="off"/>
       <div class="search-dropdown" id="searchDropdown">
        <!-- 최근 검색어 -->
        <div class="search-dropdown-header">
         <span>최근 검색어</span>
         <button type="button" class="clear-search" id="clearSearch">전체 삭제</button>
        </div>
        <div class="recent-searches" id="recentSearches"></div>

        <!-- 추천 검색어 -->
        <div class="search-dropdown-header">
         <span>추천 검색어</span>
        </div>
        <div class="recommended-searches">
         <a href="#">UX/UI 디자인</a>
         <a href="#">웹퍼블리싱</a>
         <a href="#">웹디자인</a>
        </div>
       </div>
      </div>
     </div>
  `;
 }

 /**
  * 액션 버튼 영역(로그인/사용자 메뉴)을 렌더링
  *
  * @param {string} authLinkType - 표시할 인증 링크 타입
  * @returns {string} 액션 버튼 HTML
  */
 _renderActions(authLinkType) {
  if (this._currentUser) {
   return `
    <!-- 사용자 메뉴 -->
     <div class="header-action">
      <div class="user-menu">
       <div class="user-profile-wrapper" id="userProfileWrrapper">
        <button class="user-profile-btn" id="userProfileBtn">
         <div class="user-avatar" id="userAvatar">
          <img src="assets/images/profile-image.png" alt="프로필 이미지" />
         </div>
         <span id="userName">${escapeHtml(this._currentUser.name)} 님</span>
         <i class="fa-solid fa-angle-down dropdown-icon"></i>
        </button>
        <div class="user-dropdown" id="userDropdown">
         <a href="profile.html">마이 페이지</a>
         <a href="dashboard.html">내 강의보기</a>
         <a href="not-found.html">거래내역</a>
         <a href="not-found.html" id="logoutLink">로그아웃</a>
        </div>
       </div>
      </div>
     </div>    
   `;
  }

  // 비로그인 상태일 때 - 인증 링크 타입에 따라 다르게 렌더링
  switch (authLinkType) {
   case "login":
    return `
      <div class="header-action">
      <div class="user-menu">
       <a href="signup.html">회원가입</a>
      </div>
     </div>
    `;
   case "signup":
    return `
     <div class="header-action">
      <div class="user-menu">
       <a href="login.html">로그인</a>
      </div>
     </div>
    `;
   case "none":
    return `
     <div class="header-action"></div>
    `;
   default:
    return `
     <div class="header-action">
      <div class="user-menu">
       <a href="login.html">로그인</a>
      </div>
     </div> 
    `;
  }
 }

 /**
  * 장바구니 카운트를 업데이트
  */
 updateCartCount() {}

 // ===============================================================
 // 이벤트 리스너 설정
 // ===============================================================

 /**
  * 모든 이벤트 리스너 설정
  */
 _setupEventListeners() {
  // 검색 기능 설정
  this._setupSearch();

  // 사용자 드롭다운 설정
  this._setupUserDropdown();

  // 문저 전체 클릭 이벤트 (드롭다운 닫기용)
  document.addEventListener("click", this._handleDocumenutClick);
 }

 /**
  * 검색 기능 관련 이벤트 리스너 설정
  */
 _setupSearch() {
  const searchInput = this.querySelector("#searchInput");
  const searchDropdown = this.querySelector("#searchDropdown");
  const clearSearch = this.querySelector("#clearSearch");

  if (!searchInput) return;

  // 검색창 포커스 시 드롭다웁 표시
  searchInput.addEventListener("focus", () => {
   if (searchDropdown) {
    searchDropdown.style.display = "flex";
    this._renderRecentSearches();
   }
  });

  // 검색창 블러 시 드롭다운 숨김 (약간의 지연)
  searchInput.addEventListener("blur", () => {
   setTimeout(() => {
    if (searchDropdown && !searchDropdown.contains(document.activeElement)) {
     searchDropdown.style.display = "none";
    }
   }, 200);
  });

  // 엔터 키로 검색
  searchInput.addEventListener("keypress", (e) => {
   if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (query) {
     this._performSearch(query);
    }
   }
  });

  // 전체 삭제 버튼
  if (clearSearch) {
   clearSearch.addEventListener("click", () => {
    console.log("최근 검색어가 전체 삭제되었습니다!");
    clearRecentSearches();
    this._renderRecentSearches();
   });
  }
 }

 /**
  * 사용자 드롭다운 관련 이벤트 리스너 설정
  */
 _setupUserDropdown() {
  const userProfileBtn = this.querySelector("#userProfileBtn");
  const userDropdown = this.querySelector("#userDropdown");
  const logoutLink = this.querySelector("#logoutLink");

  // 사용자 프로필 버튼 클릭 시 드롭다운 토글
  if (userProfileBtn && userDropdown) {
   userProfileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    this._isUserDropdownOpen = !this._isUserDropdownOpen;
    userDropdown.style.display = this._isUserDropdownOpen ? "block" : "none";
   });
  }

  // 로그아웃 링크 클릭
  if (logoutLink) {
   logoutLink.addEventListener("click", (e) => {
    e.preventDefault();
    setCurrentUser(null);
    window.location.href = "index.html";
   });
  }
 }

 /**
  * 문서 클릭 시 드롭다운 닫기
  *
  * @param {Event} e
  */
 _handleDocumenutClick(e) {
  const userProfileBtn = this.querySelector("#userProfileBtn");
  const userDropdown = this.querySelector("#userDropdown");

  // 드롭다운 외부 클릭 시 닫기
  if (userProfileBtn && userDropdown) {
   if (!userProfileBtn.contains(e.target) && !userDropdown.contains(e.target)) {
    this._isUserDropdownOpen = false;
    userDropdown.style.display = "none";
   }
  }
 }

 /**
  * 최근 검색어 목록을 렌더링합니다.
  */
 _renderRecentSearches() {
  const recentSearches = this.querySelector("#recentSearches");
  if (!recentSearches) return;

  const recent = getRecentSearches();

  if (recent.length === 0) {
   recentSearches.innerHTML = `<p class="no-recent">최근 검색어가 없습니다.</p>`;
   return;
  }

  recentSearches.innerHTML = recent
   .map(
    (query) => `
    <div class="recent-search-tag">
     <span class="search-query" data-query="${escapeHtml(query)}">${escapeHtml(query)}</span>
     <button class="remove-btn" type="button" data-query="${escapeHtml(query)}">×</button>
    </div>
  `,
   )
   .join("");
 }

 /**
  * 검색을 실행합니다.
  * @param {string} query - 검색어
  */
 _performSearch(query) {
  if (query) {
   addRecentSearch(query);
  }
 }

 // 라이프 사이클 메서드
 connectedCallback() {
  // 요소가 DOM에 추가될 때
  this._currentUser = getCurrentUser();
  this.render();
  this._setupEventListeners();
 }

 disconnectedCallback() {
  // 요소가 DOM에서 제거될 때

  // 이벤트 리스너 정리
  document.removeEventListener("click", this._handleClick);
 }

 /**
  * 관찰할 속성 목록을 반환
  * 이 속성들이 변경되면 attributeChangedCallback 호출됩니다.
  */
 static get observedAttributes() {
  return ["show-search", "show-auth-link"];
 }

 /**
  * 관찰 중인 속성이 변경될 때 호출됩니다.
  */
 attributeChangedCallback(name, oldValue, newValue) {
  if (oldValue !== newValue) {
   // 헤더 컴포넌트 HTML 렌더링
   this.render();
  }
 }
}

// 커스텀 엘리먼트 등록
if (!customElements.get("app-header")) {
 customElements.define("app-header", AppHeader);
}

export default AppHeader;
