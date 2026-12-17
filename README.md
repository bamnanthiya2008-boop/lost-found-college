# วิทยาลัย Lost & Found

เว็บไซต์แจ้งของหาย แจ้งพบของ และขอรับของคืนสำหรับนักศึกษาในวิทยาลัยเทคนิคกำแพงเพชร

## ความสามารถหลัก

- หน้าแรกสำหรับเลือกเมนูการใช้งาน
- แจ้งของหายด่วน พร้อมเลือกสถานที่ภายในวิทยาลัย
- แจ้งพบของที่เก็บได้
- ดูรายละเอียดสิ่งของและส่งคำขอรับคืน
- ดูประวัติการแจ้ง
- ติดต่อห้องกิจการ
- โครงสร้างเริ่มต้นสำหรับเชื่อมต่อ Supabase

## โครงสร้างไฟล์สำคัญ

```text
index.html                         หน้าเริ่มต้น
_1/code.html                       หน้าหลักรายการของหาย
_2/code.html                       หน้าแจ้งพบของ
_3/code.html                       หน้าแจ้งของหายด่วน
contact.html                       หน้าติดต่อห้องกิจการ
report-history.html                หน้าประวัติการแจ้ง
claim_item_campus_lost_found/      หน้ารายละเอียดและขอรับคืน
lost_found_college_login/          หน้าเข้าสู่ระบบ
supabase-schema.sql                โครงสร้างตาราง Supabase
supabase-config.js                 การตั้งค่า Supabase ฝั่งหน้าเว็บ
supabase-integration.js            ตัวเชื่อมฟอร์มกับ Supabase
SUPABASE_SETUP.md                  คู่มือตั้งค่า Supabase
```

## เปิดเว็บไซต์ในเครื่อง

สามารถเปิด `index.html` ได้โดยตรง หรือใช้ Live Server ใน VS Code เพื่อให้ลิงก์และการทำงานของ JavaScript ทำงานได้ครบถ้วน

ตัวอย่างเมื่อใช้ Python:

```bash
python -m http.server 5500
```

จากนั้นเปิด `http://localhost:5500`

## เชื่อมต่อ Supabase

1. สร้างโปรเจกต์ใหม่ใน Supabase
2. เปิด SQL Editor แล้วรันไฟล์ [`supabase-schema.sql`](./supabase-schema.sql)
3. เปิด Project Settings > API
4. คัดลอก Project URL และ anon key
5. ใส่ค่าใน [`supabase-config.js`](./supabase-config.js)

```js
window.SUPABASE_CONFIG = {
  url: 'https://your-project.supabase.co',
  anonKey: 'your-anon-key'
};
```

ห้ามใส่ `service_role key` หรือรหัสผ่านฐานข้อมูลในไฟล์หน้าเว็บ เพราะไฟล์เหล่านี้ถูกเปิดเผยต่อผู้ใช้ทุกคน

รายละเอียดเพิ่มเติมอยู่ใน [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md)

## เชื่อมต่อ GitHub

### 1. ตั้งค่าชื่อผู้ใช้และอีเมล Git

```bash
git config --global user.name "ชื่อของคุณ"
git config --global user.email "อีเมลของคุณ"
```

### 2. สร้าง Git repository ในโปรเจกต์

รันคำสั่งจากโฟลเดอร์เดียวกับไฟล์ `README.md`

```bash
git init
git add .
git commit -m "เริ่มต้นระบบวิทยาลัย Lost and Found"
```

### 3. สร้าง repository บน GitHub

สร้าง repository ใหม่บน GitHub แล้วคัดลอก URL เช่น:

```text
https://github.com/ชื่อผู้ใช้/lost-found-college.git
```

### 4. เชื่อมและอัปโหลดโปรเจกต์

```bash
git branch -M main
git remote add origin https://github.com/ชื่อผู้ใช้/lost-found-college.git
git push -u origin main
```

หาก GitHub ขอรหัสผ่านผ่าน HTTPS ให้ใช้ Personal Access Token แทนรหัสผ่านบัญชี GitHub

## การอัปเดตครั้งต่อไป

```bash
git add .
git commit -m "อธิบายสิ่งที่แก้ไข"
git push
```

## ข้อควรระวัง

- อย่าอัปโหลดไฟล์ `.env` หรือคีย์ลับขึ้น GitHub
- ใช้เฉพาะ Supabase anon key ในหน้าเว็บ
- ตั้งค่า Row Level Security ใน Supabase ก่อนใช้งานจริง
- ควรเพิ่มระบบ Supabase Auth สำหรับการเข้าสู่ระบบจริง
- ควรทดสอบการอัปโหลดรูปภาพและสิทธิ์การเข้าถึงข้อมูลก่อนเปิดใช้งาน

## สถานะโครงการ

ส่วนติดต่อผู้ใช้และโครงสร้างการเชื่อมต่อ Supabase ถูกเตรียมไว้แล้ว การใช้งานจริงยังต้องใส่ค่า Supabase และตั้งค่า repository บน GitHub ก่อน
