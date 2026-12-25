# สร้าง index.html ของเวอร์ชัน GitHub จากเว็บแอปหลัก (../index.html)
from pathlib import Path
here = Path(__file__).parent
page = (here.parent / "index.html").read_text()

def put(before, text):
    global page
    assert page.count(before) == 1, before
    page = page.replace(before, text + before)

put("</style>", """#gate{position:fixed;inset:0;z-index:100;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:16px}
#gate form{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:24px;width:min(340px,100%);display:flex;flex-direction:column;gap:12px}
#gate input{border:1px solid var(--line);border-radius:6px;padding:8px 10px;background:var(--paper);font-size:15px}
#gate p{margin:0;min-height:1.45em;color:var(--muted)}
""")
put('<div class="bar">', """<div id="gate"><form id="gate-form">
  <b>Sprint Dev Q&amp;A Log - UXUI</b>
  <label for="gate-password">รหัสผ่านเข้าใช้งาน</label>
  <input id="gate-password" type="password" autocomplete="current-password" placeholder="พิมพ์รหัสผ่านของทีม" required>
  <button class="btn primary" type="submit">เข้าใช้งาน</button>
  <p id="gate-message" role="status"></p>
</form></div>
""")
put("</div>\n<div class=\"tool\">", '  <button class="btn" id="logout" type="button" hidden>ออกจากระบบ</button>\n')
put('<script>\n"use strict";\nconst MAX', '<script type="module" src="app-firebase.js"></script>\n')
page = page.replace("กรุณาเข้าสู่ระบบ claude.ai และเปิดจากลิงก์ของหน้านี้", "ตรวจการเชื่อมต่ออินเทอร์เน็ตแล้วเปิดใหม่")
page = page.replace("เปิดจาก claude.ai แล้วลองใหม่", "เปิดหน้านี้ใหม่แล้วลองอีกครั้ง")
page = page.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex">')
(here / "index.html").write_text(page)
print("ok")
