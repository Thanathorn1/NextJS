"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useStudentStore } from "../store/studentStore";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

type FormValues = {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: string;
  talent: string;
  reason: string;
  faculty: string;
  university: string;
  achievements: { value: string }[];
  image?: string;
};

export default function StudentForm() {
  const addStudent = useStudentStore((s) => s.addStudent);
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: { achievements: [{ value: "" }] }
  });

  const { fields, append, remove } = useFieldArray({ control, name: "achievements" });
  const [preview, setPreview] = useState<string | null>(null);

  const onSubmit = (data: FormValues) => {
    const student = {
      id: uuidv4(),
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      phone: data.phone,
      school: data.school,
      gpa: data.gpa,
      talent: data.talent,
      reason: data.reason,
      faculty: data.faculty,
      university: data.university,
      achievements: data.achievements,
      image: preview || null,
    };

    addStudent(student);
    reset();
    setPreview(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>First Name:</label>
        <input {...register("firstName", { required: true })} />
        {errors.firstName && <span>Required</span>}
      </div>

      <div>
        <label>Last Name:</label>
        <input {...register("lastName", { required: true })} />
        {errors.lastName && <span>Required</span>}
      </div>

      <div>
        <label>Address:</label>
        <input {...register("address")} />
      </div>

      <div>
        <label>Phone:</label>
        <input {...register("phone")} />
      </div>

      <div>
        <label>School:</label>
        <input {...register("school")} />
      </div>

      <div>
        <label>GPA:</label>
        <input {...register("gpa")} />
      </div>

      <div>
        <label>Talent:</label>
        <input {...register("talent")} />
      </div>

      <div>
        <label>Reason:</label>
        <input {...register("reason")} />
      </div>

      <div>
        <label>Faculty:</label>
        <input {...register("faculty")} />
      </div>

      <div>
        <label>University:</label>
        <input {...register("university")} />
      </div>

      <div>
        <label>Achievements:</label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <input {...register(`achievements.${index}.value` as const)} />
            <button type="button" onClick={() => remove(index)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={() => append({ value: "" })}>Add Achievement</button>
      </div>

      <div>
        <label>Image:</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {preview && <img src={preview} alt="Preview" style={{ width: 100, height: 100, objectFit: "cover" }} />}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}
