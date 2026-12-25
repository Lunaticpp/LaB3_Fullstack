// ฟอร์มเพิ่มอุปกรณ์
import { useState, type FormEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const success = onAdd(name);
    if (success) {
      setName("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        aria-label="ชื่ออุปกรณ์"
        placeholder="ชื่ออุปกรณ์"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">เพิ่ม</button>
    </form>
  );
}