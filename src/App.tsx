// App: component แม่ เก็บข้อมูลและส่งลงไปให้ลูก
import { useState } from "react";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

// ตรวจชื่อไฟล์และชื่อฟังก์ชันให้ตรงกับโปรเจกต์
import type { Equipment } from "./types";
import { loadItems, saveItems } from "./data/store";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";
import { AddForm } from "./components/AddForm";

// ผู้ยืมของแอปนี้
const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const availableCount = listAvailable(items).length;

  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  // คำนวณค่าใหม่ให้เสร็จก่อน แล้วค่อย set และ save
  function update(makeNext: () => Equipment[]): boolean {
    try {
      const next = makeNext();
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
      return false;
    }
  }

  function handleBorrow(id: number) {
    update(() => borrowItem(items, id, USER_ID));
  }

  function handleReturn(id: number) {
    update(() => returnItem(items, id));
  }

  function handleRemove(id: number) {
    update(() => removeItem(items, id));
  }

  function handleAdd(name: string): boolean {
    return update(() => addItem(items, name));
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>

      {message && <p role="alert">{message}</p>}

      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>
      {open && <AddForm onAdd={handleAdd} />}

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}