import { useState } from "react";
import { useNavigate } from "react-router";
import { UserPlus, GraduationCap, Loader2, LoaderIcon } from "lucide-react";
import supabase from "../utils/supabase";
import toast, { Toaster } from "react-hot-toast";

export default function AddStudent() {
  const navigate = useNavigate(); // ✅ Instantiate navigate
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    yearLevel: "",
    course: "",
  });

  const [loading, setLoading] = useState(false);
  const [students, setStudents] = useState([]);

  const courses = ["BSIT", "BSCS", "BSIS", "BSBA", "BSED", "BSEE", "BSCE"];
  const yearLevels = [1, 2, 3, 4];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "yearLevel" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async () => {
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.yearLevel ||
      !formData.course
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true); // ✅ Start loading

    const newStudent = {
      ...formData,
      yearLevel: parseInt(formData.yearLevel),
    };

    const { data, error } = await supabase
      .from("students")
      .insert([newStudent])
      .select();

    if (error) {
      console.error("Supabase insert error:", error);
      toast.error("Failed to add student: " + error.message);
      setLoading(false);
      return;
    }

    setStudents([...students, data[0]]);
    setFormData({ firstName: "", lastName: "", yearLevel: "", course: "" });
    toast.success("Student added successfully!");

    setTimeout(() => {
      navigate("/"); // ✅ Redirect after a slight delay for toast to show
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 p-8 flex flex-col items-center justify-center">
      <Toaster position="top-right" />
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl p-10 border border-gray-200">
        {/* Header */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-3xl shadow-lg mb-4">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900">
            Student Management
          </h1>
          <p className="text-gray-600 mt-2">Add and manage student records</p>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                First Name
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                required
                disabled={loading}
              />
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="course"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Course
            </label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 bg-white"
              required
              disabled={loading}
            >
              <option value="">Select a course</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="yearLevel"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Year Level
            </label>
            <select
              id="yearLevel"
              name="yearLevel"
              value={formData.yearLevel}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 bg-white"
              required
              disabled={loading}
            >
              <option value="">Select year level</option>
              {yearLevels.map((year) => (
                <option key={year} value={year}>
                  Year {year}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl text-white text-lg font-semibold shadow-lg transition duration-300 ${
              loading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl"
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <LoaderIcon className="animate-spin w-5 h-5" />
                Adding Student...
              </div>
            ) : (
              "Add Student"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
