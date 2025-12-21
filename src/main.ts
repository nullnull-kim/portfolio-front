import { createApp } from 'vue'
import App from './App.vue'

import { createPinia } from "pinia";  // 전역 상태관리(스토어) 라이브러리
import { router } from "./router";    // /router/index.ts에서 내보낸 라우터 객체

const app = createApp(App);           // 1) Vue 앱 생성
app.use(createPinia());               // 2) Pinia 등록 (전역 변수/상태를 다룰 수 있게 됨)
app.use(router);                      // 3) Router 등록 (주소 이동 가능)
app.mount("#app");                    // 4) #app 엘리먼트에 Vue 앱 연결 (실제 화면 렌더링)
