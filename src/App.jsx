import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import {
  Login,
  Createschool,
  UpdateSchool,
  Export,
  ImportExcel,
  SAdashboard,
  Schoollist,
  Strength,
} from "./Components";
import Superadminlayout from "./Components/layout/Superadminlayout";
import PrivateRoute from "./Components/PrivateRoute/PrivateRoute";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<PrivateRoute />}>
          <Route element={<Superadminlayout />}>
            <Route path="/sadashboard" element={<SAdashboard />} />
            <Route path="/addschool" element={<Createschool />} />
            <Route path="/updateschool" element={<UpdateSchool />} />
            <Route path="/schoollist" element={<Schoollist />} />
            <Route path="/strength" element={<Strength />} />
            <Route path="/import" element={<ImportExcel />} />
            <Route path="/export" element={<Export />} />
          </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
