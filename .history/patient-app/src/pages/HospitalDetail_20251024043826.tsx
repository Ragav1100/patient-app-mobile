import React from "react";
import { useParams, Link } from "react-router-dom";
import hospitalData from "../data/hospital.json";
import type { Hospital } from "../types/Hospital";

const HospitalDetail: React.FC = () => {
  const { id } = useParams();
  const hospitalId = Number(id);

  const hospital: Hospital | undefined = hospitalData.find(
    (h) => h.id === hospitalId
  );

  if (!hospital) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-semibold">Hospital not found 😕</h2>
        <Link
          to="/hospital"
          className="text-blue-600 hover:underline mt-4 block"
        >
          Go back
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-2xl shadow-md">
      <Link to="/hospital" className="text-blue-600 hover:underline mb-4 block">
        ← Back to Hospitals
      </Link>
      <h1 className="text-3xl font-bold mb-2">{hospital.name}</h1>
      <p className="text-gray-600 mb-2">{hospital.location}</p>
      <p className="text-gray-500 mb-2">🛏️ Beds: {hospital.beds}</p>
      <p className="text-yellow-600 mb-4">⭐ Rating: {hospital.rating}</p>

      {/* Extended details — optional */}
      <div className="text-gray-700 space-y-2">
        <p><strong>Departments:</strong> Cardiology, Neurology, Orthopedics</p>
        <p><strong>Contact:</strong> +91 98765 43210</p>
        <p><strong>Emergency:</strong> 24/7 Available 🚑</p>
      </div>
    </div>
  );
};

export default HospitalDetail;
