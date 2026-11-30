# HEMO HERO – ภารกิจพิชิตฮีโมฟีเลีย

เกม Multiplayer ในห้องเรียน (วิชาสุขศึกษา ม.6) ใช้ HTML + CSS + Vanilla JS + Firebase Realtime Database โฮสต์ฟรีบน GitHub Pages

## โครงสร้างไฟล์
```
index.html          หน้าจอทั้ง 8 หน้า + ตัวละคร SVG
style.css           ธีมแดง-ขาว-น้ำเงิน Flat Design, Responsive
script.js           ระบบเกม, คำถาม 15 ข้อ, คะแนน, Multiplayer, Demo Mode
firebase-config.js  ค่าตั้งค่า Firebase (ต้องแก้)
```

## Demo Mode
ถ้ายังไม่แก้ `firebase-config.js` (ยังเป็น `YOUR_...`) เกมจะขึ้นแถบเหลืองและมีปุ่ม "ลองเล่นโหมดทดลอง"
**Demo Mode เล่นคนเดียวในเครื่อง ไม่ใช่ Multiplayer จริง** ไม่มีรหัสห้อง ไม่มีผู้เล่นอื่น

## 1) ตั้งค่า Firebase (ฟรี แพ็กเกจ Spark)
1. เข้า https://console.firebase.google.com แล้วกด **Add project** (ปิด Google Analytics ได้)
2. เมนู **Build > Authentication > Get started > Sign-in method** เปิด **Anonymous**
3. เมนู **Build > Realtime Database > Create database** เลือกโลเคชัน `asia-southeast1` (สิงคโปร์) เริ่มแบบ Locked mode
4. แท็บ **Rules** วางกฎด้านล่างแล้วกด **Publish**
5. **Project settings (ไอคอนเฟือง) > Your apps > Web (`</>`)** ลงทะเบียนแอป แล้วคัดลอกค่า `firebaseConfig` มาใส่ใน `firebase-config.js` (อย่าลืม `databaseURL`)

### Security Rules
```json
{
  "rules": {
    "rooms": {
      "$code": {
        ".read": "auth != null",
        "meta": {
          ".write": "auth != null && (!data.exists() || data.child('host').val() === auth.uid)",
          ".validate": "newData.hasChildren(['host','state'])"
        },
        "players": {
          "$uid": {
            ".write": "auth != null && auth.uid === $uid",
            ".validate": "newData.hasChildren(['name','score']) && newData.child('name').isString() && newData.child('name').val().length <= 16 && newData.child('score').isNumber()"
          }
        },
        "answers": {
          "$qi": { "$uid": { ".write": "auth != null && auth.uid === $uid && !data.exists()" } }
        }
      }
    }
  }
}
```
กฎนี้ทำให้: ต้องล็อกอินแบบ Anonymous, เฉพาะ Host เท่านั้นที่คุมสถานะห้อง, ผู้เล่นแก้ได้เฉพาะข้อมูลตัวเอง, ส่งคำตอบซ้ำไม่ได้, และไม่มีใครดูรายชื่อห้องทั้งหมดได้ (ต้องรู้รหัสห้อง)

## 2) นำขึ้น GitHub Pages
1. สร้าง repository ใหม่ (Public) บน GitHub แล้วอัปโหลดไฟล์ทั้ง 4 ไฟล์ + README.md ไว้ที่ราก
2. **Settings > Pages > Source: Deploy from a branch > Branch: main / (root) > Save**
3. รอ 1–2 นาที จะได้ลิงก์ `https://<username>.github.io/<repo>/`
4. กลับ Firebase **Authentication > Settings > Authorized domains** เพิ่ม `<username>.github.io`

## 3) วิธีทดสอบ Multiplayer
1. เปิดเว็บในคอมพิวเตอร์ครู กด **สร้างห้อง** จะได้รหัส 6 หลักและ QR
2. เปิดลิงก์ในมือถืออย่างน้อย 2 เครื่อง (หรือหน้าต่าง Incognito คนละหน้าต่าง เพราะแต่ละเบราว์เซอร์ได้ ID ผู้เล่นของตัวเอง) สแกน QR หรือกรอกรหัสห้อง ตั้งชื่อ
3. ดูรายชื่อขึ้นใน Lobby ของ Host แล้วกด **เริ่มเกม**
4. ตอบคำถามจากหลายเครื่อง ตรวจว่าตอบซ้ำไม่ได้ คะแนนและอันดับอัปเดตหลังเฉลย
5. ทดสอบหลุด: ปิดแท็บของผู้เล่นกลางเกมแล้วเปิดเว็บใหม่ จะมีปุ่ม **กลับเข้าห้อง** (คะแนนเดิมยังอยู่) Host ก็กลับเข้าได้เช่นกัน
6. ก่อนใช้จริง ซ้อมกับ 40 เครื่องไม่ได้ง่าย ให้ทดสอบ 5–10 เครื่องก่อนและตรวจ Firebase Console > Usage

## 4) ข้อจำกัดของแพ็กเกจฟรี (Spark)
- เชื่อมต่อพร้อมกัน **สูงสุด 100 การเชื่อมต่อ** (ห้อง 40 คน + Host ใช้ราว 41 จึงเหลือที่ ควรเปิดทีละห้อง)
- พื้นที่เก็บข้อมูล 1 GB และดาวน์โหลด 10 GB/เดือน ซึ่งเกมนี้ใช้น้อยมาก
- ตัวเลขข้างต้นอาจเปลี่ยนได้ ตรวจที่ https://firebase.google.com/pricing
- Host ต้องเปิดหน้าเกมค้างไว้ เพราะ Host เป็นตัวจับเวลาและเปลี่ยนข้อ หาก Host ปิดหน้า เกมจะหยุดจนกว่าจะกลับเข้าห้อง
- คะแนนคำนวณฝั่งผู้เล่น เหมาะกับห้องเรียน แต่ผู้ที่มีความรู้ด้านเทคนิคอาจแก้คะแนนตัวเองได้ ไม่ควรใช้แข่งขันที่มีรางวัลสำคัญ
- ห้องเก่าไม่ถูกลบอัตโนมัติ ลบได้ที่ Realtime Database > โหนด `rooms` (กดลบเมื่อเลิกใช้)

## 5) ความถูกต้องทางการแพทย์
เนื้อหาเน้นว่าฮีโมฟีเลียเป็นพันธุกรรมและไม่ติดต่อ แยกการปฐมพยาบาลแผลภายนอก (กดแผล) กับเลือดออกภายใน (พัก ประคบเย็น พบแพทย์) และย้ำให้พบแพทย์เมื่อรุนแรงหรือบาดเจ็บที่ศีรษะ ไม่แนะนำให้หยุดยาหรือรักษาเอง
เกมนี้ใช้เพื่อการเรียนรู้เท่านั้น **ควรให้ครูหรือผู้เชี่ยวชาญตรวจทานเนื้อหาในตัวแปร `Q` ใน `script.js` ก่อนใช้จริง**
