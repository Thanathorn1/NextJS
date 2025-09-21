"use client";


import { useParams } from "next/navigation";
import { useStudentStore } from "../../../store/studentStore";
import Image from "next/image";


export default function StudentDetailPage() {
const { id } = useParams();
const student = useStudentStore((s) => s.students.find((x) => x.id === id));


if (!student) return <div>ไม่พบนักศึกษา</div>;


return (
<div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
<div className="flex gap-4 items-start">
{student.image ? (
// next/image requires a remotePattern if external; here we assume data URL or local
<div className="w-32 h-32 bg-gray-100 rounded overflow-hidden">
<img src={student.image} alt="student" className="w-full h-full object-cover" />
</div>
) : (
<div className="w-32 h-32 bg-gray-100 rounded flex items-center justify-center">no image</div>
)}
<div>
<h3 className="text-xl font-bold">{student.firstName} {student.lastName}</h3>
<p>GPA: {student.gpa}</p>
<p>โรงเรียน: {student.school}</p>
<p>โทร: {student.phone}</p>
<p>สาขาที่เลือก: {student.faculty}</p>
<p className="mt-2">เหตุผล: {student.reason}</p>
</div>
</div>


<div className="mt-4">
<h4 className="font-semibold">Achievements / Activities</h4>
{student.achievements && student.achievements.length > 0 ? (
}