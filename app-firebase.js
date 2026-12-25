// เชื่อมหน้าเว็บเดิมกับ Firebase และดาวน์โหลดไฟล์แบบเว็บปกติ
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore, doc, collection, query, limit, getDoc, setDoc, updateDoc, deleteDoc, addDoc, onSnapshot, runTransaction } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { firebaseConfig, TEAM_EMAIL } from "./firebase-config.js";

const gate = document.getElementById("gate");
const form = document.getElementById("gate-form");
const input = document.getElementById("gate-password");
const button = form.querySelector("button");
const message = document.getElementById("gate-message");
const configured = !firebaseConfig.apiKey.startsWith("PASTE");

// ให้หน้าเว็บเรียกใช้แบบเดิม: snapshot.exists เป็นค่า และ error ที่ไม่มีสิทธิ์ใช้ข้อความเดิม
const fixError = e => { throw e && e.code === "permission-denied" ? { code: "invalid_argument" } : e && e.code === "resource-exhausted" ? { code: "quota_exceeded" } : e; };
const snapOf = s => ({ id: s.id, exists: s.exists(), data: () => s.data() });

function makeDb(fs) {
  const docRef = path => {
    const ref = doc(fs, path);
    return {
      get: () => getDoc(ref).then(snapOf, fixError),
      set: data => setDoc(ref, data).catch(fixError),
      update: data => updateDoc(ref, data).catch(fixError),
      delete: () => deleteDoc(ref).catch(fixError),
      // จองสิทธิ์ออก ID ชั่วคราว กันสองคนได้เลขซ้ำ
      acquire: ({ holder, ttlMs }) => runTransaction(fs, async tx => {
        const data = (await tx.get(ref)).data() || {};
        if (data.lockUntil > Date.now() && data.holder !== holder) return { acquired: false };
        tx.set(ref, { holder, lockUntil: Date.now() + ttlMs }, { merge: true });
        return { acquired: true };
      }).catch(fixError)
    };
  };
  const collectionRef = name => ({
    add: data => addDoc(collection(fs, name), data).catch(fixError),
    limit: n => ({
      onSnapshot: (next, error) => onSnapshot(query(collection(fs, name), limit(n)), { includeMetadataChanges: true },
        s => next({ docs: s.docs.map(snapOf), metadata: s.metadata }), error)
    })
  });
  return { doc: docRef, collection: collectionRef };
}

const downloads = {
  async save({ filename, data }) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(data);
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    return { status: "saved" };
  }
};

let ready;
const dbReady = new Promise(resolve => ready = resolve);
window.claude = { use: name => name === "db" ? dbReady : Promise.resolve(name === "downloads" ? downloads : null) };

if (!configured) {
  message.textContent = "ยังไม่ได้ตั้งค่า Firebase ใส่ค่าในไฟล์ firebase-config.js ก่อน";
  input.disabled = button.disabled = true;
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  let opened = false;

  onAuthStateChanged(auth, user => {
    if (user) {
      gate.hidden = true;
      document.getElementById("logout").hidden = false;
      if (!opened) { opened = true; ready(makeDb(getFirestore(app))); }
    } else {
      gate.hidden = false;
      input.focus();
    }
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!input.value) return;
    button.disabled = true;
    message.textContent = "กำลังตรวจรหัสผ่าน…";
    try {
      await setPersistence(auth, browserSessionPersistence);
      await signInWithEmailAndPassword(auth, TEAM_EMAIL, input.value);
      input.value = "";
      message.textContent = "";
    } catch (err) {
      message.textContent = err.code === "auth/invalid-credential" || err.code === "auth/wrong-password" ? "รหัสผ่านไม่ถูกต้อง"
        : err.code === "auth/too-many-requests" ? "ลองผิดหลายครั้งเกินไป รอสักครู่แล้วลองใหม่"
        : err.code === "auth/network-request-failed" ? "เชื่อมต่ออินเทอร์เน็ตไม่ได้"
        : "เข้าใช้งานไม่ได้ (" + err.code + ")";
      input.select();
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById("logout").addEventListener("click", async () => {
    await signOut(auth);
    location.reload();
  });
}
