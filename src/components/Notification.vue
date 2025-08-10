<template>
  <div>
    <button @click="sendNotification">FCM 알림 보내기</button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { messaging } from '@/firebase'; // Firebase 설정 임포트
import { getToken } from 'firebase/messaging'; // FCM 토큰 발급 함수

const fcmToken = ref<string | null>(null); // FCM 토큰을 저장할 변수

// FCM 토큰 발급 함수
const getFcmToken = async () => {
  try {
    // 알림 권한 확인
    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      console.error("알림 권한이 거부되었습니다.");
      return;
    }

    const token = await getToken(messaging, { 
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY
    });

    if (token) {
      fcmToken.value = token;
      console.log("발급된 FCM 토큰:", token);
    } else {
      console.log("FCM 토큰을 발급할 수 없습니다.");
    }
  } catch (error) {
    console.error("FCM 토큰 발급 중 오류 발생:", error);
  }
};


// 서버로 알림 보내는 함수
const sendNotification = async () => {
  if (!fcmToken.value) {
    console.error("FCM 토큰이 없습니다!");
    return;
  }

  const x = "126.7309669";  // 예시 값
  const y = "37.44971";  // 예시 값
  const query = "편의점";  // 예시 값

  try {
    const response = await fetch(`http://localhost:8080/api/notification/send?x=${x}&y=${y}&query=${query}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fcmToken: fcmToken.value })
    });

    const data = await response.json();
    console.log("서버 응답:", data);
  } catch (error) {
    console.error("알림 전송 실패:", error);
  }
};

// 페이지가 로드되면 FCM 토큰 발급
onMounted(() => {
  getFcmToken();
});
</script>
