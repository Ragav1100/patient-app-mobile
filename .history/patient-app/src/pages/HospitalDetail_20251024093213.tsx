import React from "react";
import { useParams, Link } from "react-router-dom";
import hospitalData from "../data/hospital.json";
import type { Hospital } from "../types/Hospital";
import { Badge } from "@/components/ui/badge"
const HospitalDetail: React.FC = () => {
  const { id } = useParams();
  const hospitalId = Number(id);

  const hospital: Hospital | undefined = hospitalData.find(
    (h) => h.id === hospitalId
  );
  const colorMap: Record<string, string> = {
    Cardiology: "bg-red-100 text-red-700",
    Neurology: "bg-blue-100 text-blue-700",
    Orthopedics: "bg-green-100 text-green-700",
    Dentistry: "bg-yellow-100 text-yellow-700",
    Oncology: "bg-purple-100 text-purple-700",
    ENT: "bg-pink-100 text-pink-700",
  };
  if (!hospital) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-semibold">Hospital not found 😕</h2>
        <Link
          to="/home"
          className="text-blue-600 hover:underline mt-4 block"
        >
          Go back
        </Link>
      </div>
    );
  }

  return (
    <div className="whole-container">
      <Link to="/home" className="text-blue-600 hover:underline mb-4 block">
        ← Back to Hospitals
      </Link>
      <h1 className="text-3xl font-bold mb-2">{hospital.name}</h1>
      <p className="text-gray-600 mb-2">{hospital.location}</p>
      <div className="flex flex-row gap-10">
          <p className="text-gray-500 mb-2 bg-gray-200 p-2 rounded-md h-10">🛏️ Beds: {hospital.beds}</p>
          <p className="text-yellow-600 mb-4 bg-amber-200 p-2 rounded-md h-10">⭐ Rating: {hospital.rating}</p>
      </div>
      {/* Extended details — optional */}
      <div className="flex flex-wrap gap-2 mt-2">
        {hospital.departments.map((dept, index) => (
          <p key={index}><strong>Departments:</strong> {dept}</p>
        ))}
      </div>


        <p><strong>Contact:</strong> +91 98765 43210</p>
        <p><strong>Emergency:</strong> 24/7 Available 🚑</p>

        <div>
          
        </div>

      </div>

  
  );
};

export default HospitalDetail;
