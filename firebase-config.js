// วางค่าจาก Firebase console > Project settings > Your apps > Web app
// ค่าเหล่านี้เปิดเผยได้ สิ่งที่ป้องกันข้อมูลคือ firestore.rules
export const firebaseConfig = {
  apiKey: "AIzaSyAcljb8Q1H10HG6uWPfArqUK3r74NqOKG8",
  authDomain: "uat-qa-af3cb.firebaseapp.com",
  projectId: "uat-qa-af3cb",
  appId: "1:561729411042:web:b9b064b00eeac9d6d9cbbb"
};

// บัญชีกลางของทีม ต้องตรงกับที่สร้างใน Authentication > Users
// ห้ามใส่รหัสผ่านในไฟล์ใดๆ
export const TEAM_EMAIL = "uxui-team@example.com";
