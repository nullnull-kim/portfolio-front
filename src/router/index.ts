import { createRouter, createWebHistory } from "vue-router"; // "주소(URL) ↔ 화면(Component)"을 연결해주는 라이브러리
import PortfolioLayout from "@/views/PortfolioLayout.vue"; // 화면으로 보여줄 페이지(컴포넌트) import

// 라우터 객체 생성
export const router = createRouter({
  history: createWebHistory(),

  //routes: URL 패턴과 컴포넌트를 매핑
  routes: [
    {
      path: "/portfolio/:slug",
      name: "portfolio",
      component: PortfolioLayout,
    },
  ],

});
