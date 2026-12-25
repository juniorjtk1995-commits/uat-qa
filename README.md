# Sprint Dev Q&A Log - UXUI (GitHub Pages + Firebase)

## 1. Firebase (console.firebase.google.com)
1. Create project
2. Build > Authentication > Sign-in method > เปิด **Email/Password**
3. Authentication > Users > Add user: อีเมล `uxui-team@example.com` และตั้งรหัสผ่านของทีม
4. Authentication > Settings > User actions > ปิด **Enable create (sign-up)**
5. Build > Firestore Database > Create database > **Production mode** (location: asia-southeast1)
6. Firestore > Rules > วางเนื้อหาจาก `firestore.rules` > Publish
7. Project settings > Your apps > Web (</>) > คัดลอกค่า config ไปใส่ `firebase-config.js`

## 2. GitHub
1. สร้าง repository แล้วอัปโหลดไฟล์ในโฟลเดอร์ `github-web` ไปไว้ที่ root
2. Settings > Pages > Source: Deploy from a branch > `main` / `(root)`
3. เปิดลิงก์ `https://<user>.github.io/<repo>/`
4. Firebase > Authentication > Settings > Authorized domains > เพิ่ม `<user>.github.io`

## ข้อควรรู้
- ห้ามเขียนรหัสผ่านลงในไฟล์ใดๆ ใน repository
- เปลี่ยนรหัส: Authentication > Users ลบบัญชีกลางแล้วสร้างใหม่ด้วยอีเมลเดิม
- ถ้าเปลี่ยนอีเมลบัญชีกลาง ต้องแก้ทั้ง `firebase-config.js` และ `firestore.rules`
- แก้หน้าเว็บหลักแล้ว ให้รัน `python3 -I build.py` เพื่อสร้าง `index.html` ใหม่
