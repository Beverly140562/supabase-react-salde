import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import StudentPage from "./pages/StudentsPage";
import AddStudent from "./pages/AddStudent";
import toast, { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentPage />} />
        <Route path="/addStudent" element={<AddStudent />} />
      </Routes>
      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;
