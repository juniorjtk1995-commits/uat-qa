// วางค่าจาก Firebase console > Project settings > Your apps > Web app
// ค่าเหล่านี้เปิดเผยได้ สิ่งที่ป้องกันข้อมูลคือ firestore.rules
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};

// บัญชีกลางของทีม ต้องตรงกับที่สร้างใน Authentication > Users
// ห้ามใส่รหัสผ่านในไฟล์ใดๆ
export const TEAM_EMAIL = "uxui-team@example.com";
