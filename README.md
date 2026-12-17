# CCD 2027 · โรงละคร เคสคอมพ์

ควิซบุคลิกสายแข่งเคสในธีมโรงละครโอเปร่า สำหรับ Chulalongkorn Case Discovery 2027 ตอบ 10 องก์ แล้วม่านเปิดเผยว่าในทีมคุณคือ The Strategist, The Situation Analyst, The Financial Planner หรือ The Researcher พร้อมตั๋วที่บันทึกเป็นรูปและแชร์ได้

- เว็บไซต์ทั้งหมดอยู่ในไฟล์เดียว: `index.html` (รูปภาพฝังอยู่ในไฟล์แล้ว)
- IG: [@cu.case.discovery](https://www.instagram.com/cu.case.discovery/)

## เปิดเว็บ

- **GitHub Pages:** Settings → Pages → Branch: `main`, โฟลเดอร์ `/ (root)` → Save แล้วเว็บจะอยู่ที่ `https://gusjungg.github.io/gg/`
- **Netlify:** เชื่อม repo นี้ ไม่ต้องตั้ง build command, publish directory คือ `/`
- **ลองบนเครื่อง:** ดับเบิลคลิก `index.html`

## ตั้งค่าเพิ่มเติม

- **รูปพรีวิวเวลาแชร์ลิงก์:** `og.jpg` (1200×630) กับไอคอน `apple-touch-icon.png` อยู่ข้าง `index.html` ลิงก์พรีวิวต้องใช้ที่อยู่เว็บเต็ม ตั้งไว้ที่ `SITE` ใน `source/tools/build.py` (ตอนนี้คือ `https://whoruinccdcasecomp.netlify.app/`) ถ้าย้ายเว็บไปที่อื่น แก้บรรทัดนั้นแล้ว build ใหม่
- **นับผลลัพธ์ (ไม่บังคับ):** สมัคร GoatCounter ฟรีที่ goatcounter.com ตั้งชื่อโค้ด เช่น `ccd2027` แล้วใส่ใน `var COUNTER = '…';` บนสุดของ `source/src/app.js` จากนั้น build ใหม่ ระบบจะนับ `quiz-start`, `quiz-result-A`…`D`, `quiz-save-image` และ `quiz-share` (ไม่ใช้คุกกี้) ถ้าเว้นว่างไว้จะไม่นับและไม่โหลดอะไรเพิ่ม ตอนนี้ตั้งไว้ที่ `gusjung` ดูผลได้ที่ https://gusjung.goatcounter.com
- **เพลงประกอบ:** ปุ่ม ♪ บนแถบด้านบน เพลงวอลทซ์เปียโนสร้างในเบราว์เซอร์ ไม่มีไฟล์เสียง เปิดไว้เป็นค่าเริ่มต้น และเริ่มเล่นเมื่อผู้ใช้แตะหน้าจอครั้งแรก (เบราว์เซอร์ไม่อนุญาตให้เล่นเสียงก่อนนั้น) ถ้ากดปิด เว็บจะจำไว้

## แก้ไขเว็บ

แก้ไฟล์ใน `source/src/` แล้วสร้าง `index.html` ใหม่:

```bash
python3 source/tools/build.py
```

| ไฟล์ | เนื้อหา |
| --- | --- |
| `source/src/content.js` | ตัวละคร คำบรรยาย คำถาม 10 องก์ และวิธีคิดคะแนน |
| `source/src/app.js` | ลำดับการแสดง ตั๋ว และรูปสำหรับบันทึก |
| `source/src/bundle.css` | หน้าตาและแอนิเมชันทั้งหมด |
| `source/src/tokens.json` | สีและฟอนต์ตาม CI (70% กรมท่า · 20% แดง · 10% ทอง, Poppins + Sukhumvit Set) |
| `source/art/` | ตัวละคร (`p-*.webp`, ใช้เวอร์ชัน `-lit` ที่ใส่แสงเงาแล้ว) พิธีกร (`p-host.webp`) นักเต้นข้างเวที (`d-*.webp`) และองค์ประกอบ (`e-*.webp`) ที่ลงสีตาม CI แล้ว |
| `source/tools/` | สคริปต์ที่ใช้ตัดและลงสีภาพจากไฟล์ต้นฉบับ (`ppl1.ai` และชีตองค์ประกอบ) |

ไฟล์ต้นฉบับ `.ai` และภาพชีตองค์ประกอบไม่ได้อยู่ใน repo นี้ ถ้าจะตัดภาพใหม่ ให้เพิ่มไฟล์เหล่านั้นแล้วแก้พาธในสคริปต์ใน `source/tools/`
