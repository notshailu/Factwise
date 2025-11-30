import React, { useState, useEffect } from "react";
import Data from "./assets/Employes.json";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import gsap from "gsap";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

ModuleRegistry.registerModules([AllCommunityModule]);

function Loader({ onFinish }) {
  useEffect(() => {
    const tl = gsap.timeline({ onComplete: onFinish });
    tl.to(".loader-logo", {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: "power3.out",
    }).to(".loader", {
      y: "-100%",
      duration: 1.2,
      ease: "power3.inOut",
      delay: 0.5,
    });
  }, [onFinish]);

  return (
    <div className="loader fixed top-0 left-0 w-full h-full bg-black flex items-center justify-center z-[999]">
      <h1 className="loader-logo text-white text-6xl md:text-4xl opacity-0 scale-50 text-center px-4 font-[cinzol] font-light">
        Loading Team Insights…
      </h1>
    </div>
  );
}

export default function App() {
  const storedData = localStorage.getItem("employeeData");
  const initialData = storedData ? JSON.parse(storedData) : Data.employees;

  const [Rowdata, setRowdata] = useState(initialData);
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(true);

  const [ColData] = useState([
    { field: "id", flex: 1, minWidth: 70 },
    { field: "firstName", flex: 1, minWidth: 120 },
    { field: "lastName", flex: 1, minWidth: 120 },
    { field: "email", flex: 1, minWidth: 180 },
    { field: "department", flex: 1, minWidth: 120 },
    { field: "position", flex: 1, minWidth: 120 },
    { field: "salary", flex: 1, minWidth: 100 },
    { field: "hireDate", flex: 1, minWidth: 120 },
    { field: "age", flex: 1, minWidth: 70 },
    { field: "location", flex: 1, minWidth: 120 },
    { field: "performanceRating", flex: 1, minWidth: 100 },
    { field: "projectsCompleted", flex: 1, minWidth: 100 },
    {
      field: "isActive",
      flex: 1,
      minWidth: 120,
      cellRenderer: (params) => {
        const toggleStatus = () => {
          setRowdata((prevRows) => {
            const updatedRows = prevRows.map((row) =>
              row.id === params.data.id ? { ...row, isActive: !row.isActive } : row
            );
            localStorage.setItem("employeeData", JSON.stringify(updatedRows));
            return updatedRows;
          });
        };

        return (
          <button
            onClick={toggleStatus}
            className={`px-2 py-1 rounded-full text-sm font-semibold transition-colors
              ${params.value ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"}
              hover:opacity-80`}
          >
            {params.value ? "Active" : "Inactive"}
          </button>
        );
      },
    },
    {
      field: "skills",
      flex: 1,
      minWidth: 150,
      valueFormatter: (params) => params.value?.join(", "),
    },
    { field: "manager", flex: 1, minWidth: 120 },
  ]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader onFinish={() => setLoading(false)} />;

  return (
    <div className="w-full min-h-screen p-4 md:p-6 bg-black flex flex-col gap-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-300">
          Employee Dashboard
        </h1>
        <p className="text-gray-400 mt-1 text-sm md:text-base">
          Manage, search, and analyze employee information easily.
        </p>
      </div>

      <div className="relative w-full md:w-1/3">
        <input
          type="text"
          placeholder="Search employees..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="pl-10 p-2 md:p-3 w-full rounded-xl border border-gray-200 bg-white shadow-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
        />
      </div>

      <div
        className="
          ag-theme-quartz 
          w-full h-[60vh] md:h-[75vh]
          rounded-2xl shadow-xl overflow-auto bg-white
        "
      >
        <AgGridReact
          rowData={Rowdata}
          columnDefs={ColData}
          quickFilterText={searchValue}
          rowHeight={40}
          headerHeight={45}
          animateRows={true}
          enableCellTextSelection={true}
          domLayout="autoHeight"
          suppressHorizontalScroll={false}
        />
      </div>
    </div>
  );
}
