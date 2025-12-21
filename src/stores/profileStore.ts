import { defineStore } from "pinia";

// GET /profile/{slug} 호출했을 때 오는 응답 타입(필요 최소)
type ProfileResponse = {
  id: number; // 전역 식별자
};

export const useProfileStore = defineStore("profile", {
  state : () => ({ // state: 전역으로 유지되는 데이터
    slug: "" as string, // URL 식별자, ex."my"
    profileId: null as number | null, // 포트폴리오 고유 식별자
    loading: false as boolean, // 프로필 데이터를 서버에서 가져오는 중인지 여부 (화면에서 "로딩중" 표시용)
    error: null as string | null, // 에러 메시지(화면에서 표시용)
}),

  actions: { // actions: state를 변경하는 함수들

    // slug 설정
    setSlug(slug: string) {
      this.slug = slug;
    },

    // slug로 profileId를 조회해서 전역에 저장
    async fetchProfileIdBySlug(slug: string) {
      this.loading = true;
      this.error = null;
      this.slug = slug;
      try {
        // 백엔드 호출: http://localhost:8080/profile/my
        const response = await fetch(`/api/profile/${encodeURIComponent(slug)}`, {
          method: "GET",
          headers: { Accept: "application/json" },
        });
        // HTTP 에러 처리
        if (!response.ok) {
          throw new Error(`프로필 조회 실패! status[${response.status}]`);
        }
        // 응답 JSON 파싱
        const data = await response.json();

        // 응답 데이터 검증
        if(typeof data.id !== "number") {
          throw new Error("프로필의 type이 number가 아닙니다!");
        }

        // profile 데이터 저장
        const profile: ProfileResponse = data;

        // 전역 상태에 profileId 저장
        this.profileId = data.id;
        return data.id;

      } catch (error: any) {
        this.profileId = null;
        this.error = error.message || "An error occurred while fetching profile data.";
        throw error
      } finally {
        this.loading = false;
      }
    }
  },

  getters: {
    requiredProfileId(state): number {
      if (state.profileId === null) {
        throw new Error("Profile ID is not set.");
      }
      return state.profileId;
    }
  },
});
