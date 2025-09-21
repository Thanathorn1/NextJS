"use client";

import Link from "next/link";
import { useState } from "react";
import { useStudentStore } from "../store/studentStore";

export default function StudentTable() {
  const { students } = useStudentStore();
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sortedStudents = [...students].sort((a, b) => {
    if (sortOrder === "asc") {
      return parseFloat(a.gpa) - parseFloat(b.gpa);
    }
    return parseFloat(b.gpa) - parseFloat(a.gpa);
  });

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">รายชื่อนักศึกษา</h2>
      <button
        onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        className="px-3 py-2 bg-blue-600 text-white rounded-md mb-4"
      >
        เรียงตาม GPA ({sortOrder === "asc" ? "ต่ำ → สูง" : "สูง → ต่ำ"})
      </button>

      <table className="table-auto border-collapse w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ชื่อ</th>
            <th className="border px-4 py-2">นามสกุล</th>
            <th className="border px-4 py-2">GPA</th>
            <th className="border px-4 py-2">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {sortedStudents.map((student, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{student.firstName}</td>
              <td className="border px-4 py-2">{student.lastName}</td>
              <td className="border px-4 py-2">{student.gpa}</td>
              <td className="border px-4 py-2 text-blue-600 underline">
                <Link href={`/teacher/${index}`}>ดูเพิ่มเติม</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
