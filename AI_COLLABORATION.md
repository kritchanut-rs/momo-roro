# AI Collaboration Protocol

เจ้าของโปรเจกต์เป็นผู้อนุมัติและส่งต่อข้อมูลระหว่าง AI; AI ไม่ได้คุยกันโดยตรง.

## ลำดับ

1.  สำรอง source เดิมและแยก branch/สำเนาพัฒนา ไม่ deploy ทับของจริง.
2.  Claude วิเคราะห์ source และ MASTER_PLAN.md ก่อน ยังไม่แก้โค้ด. เสนอ architecture, schema, security, event/interface, performance 40 คน, สูตรโล่/บอส, เกณฑ์ฉายาและ tie-break, แผนทดสอบและความเสี่ยง.
3.  เจ้าของส่งแผนให้ ChatGPT review แล้วอนุมัติ.
4.  Claude พัฒนา core logic, Firebase, multiplayer, game state, scoring เดิม, timing, reconnect, stats, achievement/title logic และ hooks สำหรับ UI. ทดสอบทีละส่วน.
5.  Claude ส่ง source ล่าสุดพร้อม AI_HANDOFF.md, CHANGELOG.md, TEST_CHECKLIST.md.
6.  ChatGPT ลงมือพัฒนา UI/UX, HTML/CSS/SVG, animation, notification, reveal, entrance, evolution, shield, boss, LOCK IN, podium, Wrapped, IG Story, credits และ code review โดยใช้ interface ที่ตกลง.
7.  Claude integration review และแก้ core issues; ChatGPT final QA; เจ้าของทดสอบและอนุมัติ deploy.

## กติกา

ใช้ source revision เดียวกัน ไม่แก้ไฟล์คนละเวอร์ชันพร้อมกัน. ระบุ commit/hash หรือชื่อ archive ทุก handoff. แยก logic จาก presentation; UI ล้มเหลวต้องไม่ทำเกมหลักล้ม. ไม่เปลี่ยน schema/interface โดยไม่แจ้งและอนุมัติ. ไม่เปลี่ยนคำถาม เฉลย เกร็ดความรู้ คะแนน โลโก้ ธีม เสียงเดิมโดยพลการ. ไม่เพิ่ม/ตัดระบบเอง. บันทึกไฟล์ที่เปลี่ยน เหตุผล ผลทดสอบและข้อจำกัด. ห้ามอ้าง TESTED ถ้าไม่ได้ทดสอบจริง. ไม่เผยแพร่ credentials/private keys. ใช้ security rules จริงและทดสอบสิทธิ์ Host/Player. รักษาความเป็นส่วนตัว. MASTER_PLAN.md เป็นข้อกำหนดร่วม; ข้อเสนอที่ยังไม่อนุมัติต้องแยกไว้.

## คำสั่งเริ่มต้นสำหรับ Claude

อ่าน source archive และเอกสารนี้พร้อม MASTER_PLAN.md. วิเคราะห์และเสนอแผนก่อนเขียนโค้ด. แจ้งปัญหาและทางเลือกพร้อมผลกระทบ. หลังเจ้าของอนุมัติจึงเริ่ม core logic และส่งมอบตาม AI_HANDOFF.md. อย่า deploy โดยไม่ได้รับอนุญาต.
