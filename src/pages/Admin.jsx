import {
  FaUsers,
  FaCalendarCheck,
  FaPills,
  FaPhoneAlt
} from "react-icons/fa";
import axios from 'axios';
import { useEffect, useState } from "react";

export default function AdminDashboard() {

  const [patientsData, setPatientsData] = useState([])

  async function patientsDatafunc(){
    try {
      const response = await axios.get('http://localhost:3000/api/patients');
      if(response.statusText='OK'){
        setPatientsData(response.data);
      }

    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    patientsDatafunc();
  }, [])
  
  return (
    <div className="min-h-screen bg-gray-50">

      <div className="flex">

        {/* Sidebar */}

        <aside className="hidden lg:flex w-64 min-h-screen bg-teal-900 text-white flex-col">

          <div className="p-6 border-b border-teal-700">
            <h1 className="text-2xl font-bold">
              SkinCare Hospital
            </h1>
          </div>

          <nav className="flex-1 p-4 space-y-3">
            <button className="w-full text-left bg-teal-700 p-3 rounded-lg">
              Dashboard
            </button>
            <button className="w-full text-left p-3">Patients</button>
            <button className="w-full text-left p-3">Appointments</button>
            <button className="w-full text-left p-3">Medicines</button>
            <button className="w-full text-left p-3">Calls / Agent</button>
          </nav>

        </aside>
        <main className="flex-1 p-4 md:p-8">
          <div className="flex flex-col md:flex-row justify-between mb-8">
            <div>
              <h2 className="text-gray-500">Welcome Back</h2>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            </div>

            <button className="mt-4 md:mt-0 border rounded-lg px-4 py-2">
              June 9 - June 15, 2026
            </button>
          </div>

          {/* Stats */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <div className="bg-white rounded-xl p-5 shadow">
              <FaUsers size={30} className="text-green-600" />
              <p className="mt-3 text-gray-500">
                Total Patients
              </p>
              <h2 className="text-3xl font-bold">
                1,644
              </h2>
            </div>

            <div className="bg-white rounded-xl p-5 shadow">
              <FaCalendarCheck size={30} className="text-purple-600" />
              <p className="mt-3 text-gray-500">
                Today's Appointments
              </p>
              <h2 className="text-3xl font-bold">
                48
              </h2>
            </div>

            <div className="bg-white rounded-xl p-5 shadow">
              <FaCalendarCheck size={30} className="text-orange-500" />
              <p className="mt-3 text-gray-500">
                Upcoming Appointments
              </p>
              <h2 className="text-3xl font-bold">
                125
              </h2>
            </div>

            <div className="bg-white rounded-xl p-5 shadow">
              <FaPills size={30} className="text-red-500" />
              <p className="mt-3 text-gray-500">
                Medicine Reminders
              </p>
              <h2 className="text-3xl font-bold">
                312
              </h2>
            </div>

          </div>

          {/* Calling Queue */}

          <div className="grid lg:grid-cols-3 gap-6 mt-8">

            <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">

              <h2 className="font-bold text-xl mb-4">
                Calling Agent Queue
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between bg-gray-50 p-4 rounded-lg">
                  <div>
                    <h3 className="font-semibold">
                      Appointment Reminders
                    </h3>

                    <p className="text-sm text-gray-500">
                      23 Calls Pending
                    </p>
                  </div>

                  <FaPhoneAlt className="text-green-600" />
                </div>

                <div className="flex justify-between bg-gray-50 p-4 rounded-lg">
                  <div>
                    <h3 className="font-semibold">
                      Medicine Reminders
                    </h3>

                    <p className="text-sm text-gray-500">
                      67 Calls Pending
                    </p>
                  </div>

                  <FaPhoneAlt className="text-purple-600" />
                </div>

              </div>

            </div>

            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="font-bold text-xl mb-4">
                Upcoming Appointments
              </h2>

              <div className="space-y-4">

                <div>
                  <h4 className="font-medium">
                    Ethan Carter
                  </h4>

                  <p className="text-sm text-gray-500">
                    12 Jun 2026
                  </p>
                </div>

                <div>
                  <h4 className="font-medium">
                    Noah Patel
                  </h4>

                  <p className="text-sm text-gray-500">
                    14 Jun 2026
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Patients Table */}
          <div className="bg-white rounded-xl shadow mt-8 p-6 overflow-x-auto">
            <div className="flex justify-between mb-5">
              <h2 className="text-xl font-bold">Patients List</h2>
              <button className="bg-teal-700 text-white px-4 py-2 rounded-lg">
                Add Patient
              </button>
            </div>
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">ID</th>
                  <th className="text-left py-3">Patient</th>
                  <th className="text-left py-3">Disease</th>
                  <th className="text-left py-3">First Appointment</th>
                  <th className="text-left py-3">Next Appointment</th>
                  <th className="text-left py-3">Medicines</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {patientsData.map((patient) => (
                  <tr key={patient.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">{patient.id}</td>
                    <td>{patient.patient}</td>
                    <td>{patient.disease}</td>
                    <td>{patient.firstAppointment}</td>
                    <td>{patient.nextAppointment}</td>
                    <td>{patient.medicines}</td>
                    <td><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        {patient.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}