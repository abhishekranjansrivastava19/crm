// UpdateSchool.jsx
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { updateSchool } from "../../features/schoolSlice";

const schema = yup.object().shape({
  school_Id: yup.string().required("School ID is required"),
  school_name: yup.string().required("School Name is required"),
  school_code: yup.string().required("School Code is required"),
  stablish_year: yup.string().required("Established Year is required"),
  total_teacher: yup
    .number()
    .typeError("Total Teachers must be a number")
    .required("Total Teachers is required"),
  school_add: yup.string().required("Address is required"),
  school_mobile: yup
    .string()
    .matches(/^\d{10}$/, "Mobile must be 10 digits")
    .required("Mobile is required"),
  school_email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  fee_link: yup.string().url("Must be a valid URL").nullable(),
  gallery_link: yup.string().url("Must be a valid URL").nullable(),
  about_school: yup.string().nullable(),
  facilities: yup.string().nullable(),
  school_active: yup.boolean(),
  type: yup.string().required("School Type is required"),
  logo: yup
    .mixed()
    .test("fileSize", "Logo file is too large", (value) =>
      value?.[0] ? value[0].size <= 5 * 1024 * 1024 : true
    ),
});

function UpdateSchool() {
  const dispatch = useDispatch();
  const location = useLocation();
  const [logoName, setLogoName] = useState("");
  const schoolToEdit = location.state?.schoolToEdit;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { school_active: false },
  });

  useEffect(() => {
    if (schoolToEdit) {
      reset({
        school_Id: schoolToEdit.school_Id,
        school_name: schoolToEdit.school_name,
        school_code: schoolToEdit.school_code,
        stablish_year: schoolToEdit.stablish_year,
        total_teacher: schoolToEdit.total_teacher,
        school_add: schoolToEdit.school_add,
        school_mobile: schoolToEdit.school_mobile,
        school_email: schoolToEdit.school_email,
        fee_link: schoolToEdit.fee_link,
        gallery_link: schoolToEdit.gallery_link,
        about_school: schoolToEdit.about_school,
        facilities: schoolToEdit.facilities,
        school_active: schoolToEdit.school_active === "true",
        type: schoolToEdit.type,
        logo: schoolToEdit.school_logo,
      });
    }

    if (schoolToEdit?.school_logo) {
      setLogoName(schoolToEdit.school_logo); // Set the initial file name
    }
  }, [reset, schoolToEdit]);

  const onSubmit = async (data) => {
    const payload = {
      school_Id: data.school_Id,
      school_name: data.school_name,
      school_code: data.school_code,
      stablish_year: data.stablish_year,
      total_teacher: data.total_teacher.toString(),
      school_add: data.school_add,
      school_mobile: data.school_mobile,
      school_email: data.school_email,
      fee_link: data.fee_link || "",
      gallery_link: data.gallery_link || "",
      about_school: data.about_school || "",
      facilities: data.facilities || "",
      school_logo: data.logo?.[0]?.name || schoolToEdit.school_logo,
      school_active: data.school_active ? "true" : "false",
      type: data.type,
      created_date: schoolToEdit.created_date,
    };

    const result = await Swal.fire({
      title: "Update School?",
      text: "Are you sure you want to update this school?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, update it!",
    });

    if (result.isConfirmed) {
      try {
        await dispatch(updateSchool(payload)).unwrap();
        Swal.fire(
          "Updated!",
          "School has been updated successfully.",
          "success"
        );
        reset();
      } catch (error) {
        Swal.fire("Error!", error.message || "Something went wrong.", "error");
      }
    }
  };

  return (
    <div className="flex-1 p-4 sm:p-6 min-h-screen flex flex-col items-center">
      <div
        className="p-6 rounded shadow-md w-full max-w-7xl"
        style={{ backgroundColor: "var(--form-bg)" }}
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <InputField
            register={register}
            errors={errors}
            name="school_Id"
            placeholder="School ID"
          />
          <InputField
            register={register}
            errors={errors}
            name="school_name"
            placeholder="School Name"
          />
          <InputField
            register={register}
            errors={errors}
            name="school_code"
            placeholder="School Code"
          />
          <InputField
            register={register}
            errors={errors}
            name="stablish_year"
            placeholder="Established Year"
          />
          <InputField
            register={register}
            errors={errors}
            name="total_teacher"
            placeholder="Total Teachers"
            type="number"
          />
          <InputField
            register={register}
            errors={errors}
            name="school_add"
            placeholder="Address"
          />
          <InputField
            register={register}
            errors={errors}
            name="school_mobile"
            placeholder="Mobile"
          />
          <InputField
            register={register}
            errors={errors}
            name="school_email"
            placeholder="Email"
            type="email"
          />
          <InputField
            register={register}
            errors={errors}
            name="fee_link"
            placeholder="Fee Payment Link"
          />
          <InputField
            register={register}
            errors={errors}
            name="gallery_link"
            placeholder="Gallery URL"
          />
          <InputField
            register={register}
            errors={errors}
            name="about_school"
            placeholder="About School"
          />
          <InputField
            register={register}
            errors={errors}
            name="facilities"
            placeholder="Facilities (e.g. Library, Lab)"
          />
          <InputField
            register={register}
            errors={errors}
            name="type"
            placeholder="School Type"
          />

          <div className="col-span-1">
            <label htmlFor="logo-upload" className="block text-sm font-medium text-gray-700 mb-1">
    Upload Logo
  </label>
            <div
              className="relative flex items-center w-full border rounded-sm px-3 py-1.5 text-sm bg-white focus-within:ring-2 focus-within:ring-[var(--header)]"
              style={{ borderColor: "var(--header)" }}
            >
              <label
                htmlFor="logo-upload"
                className="cursor-pointer font-semibold bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded text-sm mr-3"
              >
                Choose File
              </label>
              <span className="truncate text-gray-700">
                {logoName || "No file chosen"}
              </span>
              <input
                id="logo-upload"
                type="file"
                {...register("logo")}
                onChange={(e) => {
                  if (e.target.files[0]) {
                    setLogoName(e.target.files[0].name);
                  } else if (schoolToEdit?.school_logo) {
                    setLogoName(schoolToEdit.school_logo);
                  } else {
                    setLogoName("");
                  }
                }}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            {errors.logo && (
              <p className="text-sm mt-1 text-red-600">{errors.logo.message}</p>
            )}
          </div>

          <div className="flex items-center gap-2 col-span-1 sm:col-span-2">
            <input
              type="checkbox"
              {...register("school_active")}
              className="cursor-pointer"
            />
            <span className="text-sm">Is Active</span>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <button
              type="submit"
              className="hover-button px-6 py-2 rounded-sm w-full"
            >
              Update School
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateSchool;

const InputField = ({ register, errors, name, placeholder, type = "text" }) => (
  <div className="col-span-1">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {placeholder} 
    </label>
    <input
      type={type}
      {...register(name)}
      placeholder={placeholder}
      className="w-full rounded-sm px-3 py-2 focus:outline-none focus:ring-2"
      style={{
        "--tw-ring-color": "var(--header)",
        border: "1px solid var(--header)",
      }}
    />
    {errors[name] && (
      <p className="text-sm mt-1 text-red-600">{errors[name]?.message}</p>
    )}
  </div>
);
