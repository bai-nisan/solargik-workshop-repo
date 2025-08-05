import React from "react";
import DeploymentList from "../components/DeploymentList";

const Deployments: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            IoT Device Deployments
          </h1>
          <p className="mt-2 text-gray-600">
            Monitor firmware deployment progress across your solar tracking
            devices
          </p>
        </div>

        {/* Deployment List */}
        <DeploymentList />
      </div>
    </div>
  );
};

export default Deployments;
