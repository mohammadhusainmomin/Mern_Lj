import React, { useEffect, useState } from "react";

const List = () => {
  const [StudentData, setStudentData] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user")) || [];
    console.log(data)
    setStudentData(data);
  }, []);

  return (
    <div className="min-h-screen  py-10 px-4">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="bg-white rounded-t-2xl shadow-sm px-6 py-5">
          <h1 className="text-2xl font-bold text-gray-800">
            Student List
          </h1>

          <p className="text-gray-500 mt-1">
            Total Students: {StudentData.length}
          </p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-b-2xl shadow-lg overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              {/* Table Header */}
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold uppercase">
                    ID
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold uppercase">
                    First Name
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold uppercase">
                    Last Name
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-200">

                {StudentData.length > 0 ? (
                  StudentData.map((data, index) => (
                    <tr
                      key={index}
                      className="hover:bg-blue-50 transition duration-200"
                    >
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {index + 1}
                      </td>

                      <td className="px-6 py-4 text-gray-800 font-semibold">
                        {data.firstname}
                      </td>

                      <td className="px-6 py-4 text-gray-700">
                        {data.lastname}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="3"
                      className="px-6 py-10 text-center text-gray-500"
                    >
                      No student data found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
};

export default List;

