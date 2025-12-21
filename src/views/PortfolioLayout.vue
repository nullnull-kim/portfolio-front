<template>
  <div style="padding: 16px;">
    <h2>Portfolio</h2>

    <!-- 로딩 중이면 로딩 표시 -->
    <p v-if="profile.loading">프로필 로딩 중...</p>

    <!-- 에러 있으면 에러 표시 -->
    <p v-else-if="profile.error">오류: {{ profile.error }}</p>

    <!-- 정상 로드되면 slug / profileId 출력 -->
    <div v-else>
      <p>slug: {{ profile.slug }}</p>
      <p>profileId: {{ profile.profileId }}</p>
    </div>
  </div>
</template>


<script setup lang="ts">
// 현재 URL 정보를 읽기 위해 vue-router의 useRoute 사용
import { onMounted, watch } from "vue";
import { useRoute } from "vue-router";

// 전역 스토어 사용
import { useProfileStore } from "@/stores/profileStore";

const route = useRoute();
const profile = useProfileStore();

// URL에서 slug를 뽑아 profileId를 로드하는 함수
async function loadProfile() {
  const slug = String(route.params.slug ?? "");
  if (!slug) return;

  // slug로 백엔드 호출 → profileId 저장
  await profile.fetchProfileIdBySlug(slug);
}

// 첫 진입 시 로드
onMounted(loadProfile);

// 같은 화면에서 slug만 바뀌는 경우(예: /portfolio/a → /portfolio/b) 대응
watch(
  () => route.params.slug,
  async () => {
    await loadProfile();
  }
);
</script>
