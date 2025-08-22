import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { createSchool } from "../../features/schoolSlice";
import { loginUserCreate } from "../../services/loginService"; 

// ✅ Yup validation schema
const schema = yup.object().shape({
  school_Id: yup.string(),
  school_name: yup.string(),
  school_code: yup.string(),
  stablish_year: yup.string(),
  total_teacher: yup.number().typeError("Total Teachers must be a number"),
  school_add: yup.string(),
  school_mobile: yup.string().matches(/^\d{10}$/, "Mobile must be 10 digits"),
  school_email: yup.string().email("Invalid email"),
  fee_link: yup.string().url("Must be a valid URL").nullable(),
  gallery_link: yup.string().url("Must be a valid URL").nullable(),
  about_school: yup.string().nullable(),
  facilities: yup.string().nullable(),
  school_active: yup.boolean(),
  type: yup.string(),
  logo: yup
    .mixed()
    .test("fileSize", "Logo file is too large", (value) =>
      value?.[0] ? value[0].size <= 5 * 1024 * 1024 : true
    ),
});

function CreateSchool() {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      school_active: false,
    },
  });

  const onSubmit = async (data) => {
    const requiredFields = [
      "school_Id",
      "school_name",
      "school_code",
      "stablish_year",
      "total_teacher",
      "school_add",
      "school_mobile",
      "school_email",
      "type",
    ];

    const missingFields = requiredFields.filter((field) => {
      if (field === "logo") return !data.logo?.[0];
      return !data[field] || data[field].toString().trim() === "";
    });

    if (missingFields.length > 0) {
      Swal.fire("Error!", "Please fill all required fields (*)", "error");
      return;
    }

    const createdDate = new Date().toISOString();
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
      school_logo: data.logo?.[0]?.name || "",
      school_active: data.school_active ? "true" : "false",
      type: data.type,
      created_date: createdDate,
    };

    const result = await Swal.fire({
      title: "Create School?",
      text: "Are you sure you want to create this school?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, create it!",
    });

    if (result.isConfirmed) {
      try {
        await dispatch(createSchool(payload)).unwrap();

         // 👇 Create user after school creation
      const loginPayload = {
        userId: data.school_Id,
        username: data.school_mobile,
        password: data.school_mobile,
        type: "ADMIN",
        school_code: data.school_code,
        school_name: data.school_name,
        school_logo: data.logo?.[0]?.name || "",
        school_Id: data.school_Id,
        created_date: createdDate,

      };

      await loginUserCreate(loginPayload);
        Swal.fire(
          "Created!",
          "School and User created successfully.",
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
        className=" p-6 rounded shadow-md w-full max-w-7xl"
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
            required={true}
          />
          <InputField
            register={register}
            errors={errors}
            name="school_name"
            placeholder="School Name"
            required={true}
          />
          <InputField
            register={register}
            errors={errors}
            name="school_code"
            placeholder="School Code"
            required={true}
          />
          <InputField
            register={register}
            errors={errors}
            name="stablish_year"
            placeholder="Established Year"
            required={true}
          />
          <InputField
            register={register}
            errors={errors}
            name="total_teacher"
            placeholder="Total Teachers"
            type="number"
            required={true}
          />
          <InputField
            register={register}
            errors={errors}
            name="school_add"
            placeholder="Address"
            required={true}
          />
          <InputField
            register={register}
            errors={errors}
            name="school_mobile"
            placeholder="Mobile"
            required={true}
          />
          <InputField
            register={register}
            errors={errors}
            name="school_email"
            placeholder="Email"
            type="email"
            required={true}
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
            required={true}
          />

          {/* File Upload */}
          <div className="col-span-1 cursor-pointer">
            <label
              htmlFor="logo-upload"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Upload Logo
            </label>
            <input
              type="file"
              {...register("logo")}
              className="block w-full border rounded-sm text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold  file:bg-gray-100 hover:file:bg-gray-200 cursor-pointer"
            />
            {errors.logo && (
              <p className="text-sm mt-1 text-red-600">{errors.logo.message}</p>
            )}
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2 col-span-1 sm:col-span-2">
            <input
              type="checkbox"
              {...register("school_active")}
              className="cursor-pointer"
            />
            <span className="text-sm">Is Active</span>
          </div>
          <h6 className="text-sm mt-1 text-red-600">* are mendatory</h6>

          {/* Submit */}
          <div className="col-span-1 sm:col-span-2">
            <button
              type="submit"
              className="hover-button px-6 py-2 rounded-sm w-full"
            >
              Create School
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateSchool;

// ✅ Reusable Input Field Component
const InputField = ({
  register,
  errors,
  name,
  placeholder,
  type = "text",
  required = false,
}) => (
  <div className="col-span-1">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {placeholder} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      {...register(name)}
      placeholder={placeholder}
      className="w-full  rounded-sm px-3 py-2 focus:outline-none focus:ring-2"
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
