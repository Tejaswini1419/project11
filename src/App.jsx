import React from "react";

export default function App() {

  const attendanceData = [
    { subject: "Mathematics", percentage: 82 },
    { subject: "Data Structures", percentage: 74 },
    { subject: "Operating Systems", percentage: 58 },
    { subject: "Database Systems", percentage: 91 },
    { subject: "Computer Networks", percentage: 65 }
  ];

  const getColor = (percentage) => {
    if (percentage > 75) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-400";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navigation Bar */}
      <nav className="bg-blue-700 text-white p-5 shadow-lg">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
          
          <h1 className="text-2xl font-bold">
            Student Attendance Dashboard
          </h1>

          <div className="mt-3 md:mt-0 flex flex-col md:flex-row md:space-x-8 text-sm">
            <p><span className="font-semibold">Name:</span> Muramreddy Tejaswini</p>
            <p><span className="font-semibold">Reg No:</span> 2500032601</p>
            <p><span className="font-semibold">Department:</span> CSE</p>
            <p><span className="font-semibold">Year:</span> I</p>

          </div>
        </div>
      </nav>

      {/* Attendance Section */}
      <div className="p-8">
        
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">
          Subject Attendance Overview
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {attendanceData.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition duration-300"
            >
              
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                {item.subject}
              </h3>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-5">
                <div
                  className={`${getColor(item.percentage)} h-5 rounded-full flex items-center justify-center text-xs font-medium text-white`}
                  style={{ width: `${item.percentage}%` }}
                >
                  {item.percentage}%
                </div>
              </div>

              <p className="mt-4 text-gray-600 font-medium">
                Attendance: {item.percentage}%
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}