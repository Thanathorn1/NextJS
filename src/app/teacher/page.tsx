"use client";


import StudentTable from "../../components/StudentTable";


export default function TeacherPage() {
return (
<div className="max-w-4xl mx-auto">
<h2 className="text-2xl font-semibold mb-4">หน้าครู — รายชื่อนักศึกษา</h2>
<StudentTable />
</div>
);
}