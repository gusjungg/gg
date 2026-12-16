# CCD 2027 · โรงละคร เคสคอมพ์

ควิซบุคลิกสายแข่งเคสในธีมโรงละครโอเปร่า สำหรับ Chulalongkorn Case Discovery 2027 ตอบ 10 องก์ แล้วม่านเปิดเผยว่าในทีมคุณคือ The Strategist, The Situation Analyst, The Financial Planner หรือ The Researcher พร้อมตั๋วที่บันทึกเป็นรูปและแชร์ได้

- เว็บไซต์ทั้งหมดอยู่ในไฟล์เดียว: `index.html` (รูปภาพฝังอยู่ในไฟล์แล้ว)
- IG: [@cu.case.discovery](https://www.instagram.com/cu.case.discovery/)

## เปิดเว็บ

- **GitHub Pages:** Settings → Pages → Branch: `main`, โฟลเดอร์ `/ (root)` → Save แล้วเว็บจะอยู่ที่ `https://gusjungg.github.io/gg/`
- **Netlify:** เชื่อม repo นี้ ไม่ต้องตั้ง build command, publish directory คือ `/`
- **ลองบนเครื่อง:** ดับเบิลคลิก `index.html`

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
