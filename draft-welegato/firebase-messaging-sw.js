// 웹에서 탭이 백그라운드/닫힌 상태일 때 FCM 푸시를 받아 브라우저 알림으로
// 띄워주는 서비스워커. firebase_messaging 패키지가 getToken() 호출 시 이
// 경로(web/firebase-messaging-sw.js → 빌드 후 루트의 firebase-messaging-sw.js)를
// 자동으로 찾아 등록한다 — 직접 registerServiceWorker를 부를 필요 없다.
importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js');

// firebase_options.dart의 DefaultFirebaseOptions.web과 동일한 값 —
// 서비스워커는 별도 스크립트라 Dart 코드의 설정을 그대로 못 쓰고 여기
// 다시 적어야 한다.
firebase.initializeApp({
  apiKey: 'AIzaSyDSEi0BznCcb1eQmriTHDUUzLuacYXlAvA',
  authDomain: 'project-f7d724ba-c672-49a1-8c4.firebaseapp.com',
  projectId: 'project-f7d724ba-c672-49a1-8c4',
  storageBucket: 'project-f7d724ba-c672-49a1-8c4.firebasestorage.app',
  messagingSenderId: '727452698262',
  appId: '1:727452698262:web:4efade14e8fff83e33a4b7',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notification = payload.notification || {};
  self.registration.showNotification(notification.title || 'welegato', {
    body: notification.body,
    // 상대 경로로 둔다(웹앱이 /app/ 아래에 있던 때부터의 규칙 — 서브도메인에서도 맞다).
    icon: 'assets/icon-192.png',
    data: payload.data,
    // 같은 대화방 알림은 한 칸에서 최신 메시지로 바뀐다(2026-10-07).
    tag: (payload.data && (payload.data.conversation_id || payload.data.consultation_id)) || undefined,
    renotify: !!(payload.data && (payload.data.conversation_id || payload.data.consultation_id)),
  });
});

// 알림을 클릭하면 이미 열려있는 탭을 포커스하고 알림 내용(data)을 넘기거나,
// 없으면 ?push=<data>로 새로 연다 — 어느 화면을 열지는 앱 안에서
// (push_notification_service.dart의 onNotificationTapped, 2026-10-14) 정한다.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        // 같은 주소의 다른 페이지(회사 홈페이지 등)는 건너뛴다.
        if (client.url.startsWith(self.registration.scope) && 'focus' in client) {
          client.postMessage({ welegatoPush: data });
          return client.focus();
        }
      }
      // 서비스워커 범위(웹앱 주소)를 연다.
      if (clients.openWindow) {
        const url = new URL(self.registration.scope);
        url.searchParams.set('push', JSON.stringify(data));
        return clients.openWindow(url.toString());
      }
    }),
  );
});
