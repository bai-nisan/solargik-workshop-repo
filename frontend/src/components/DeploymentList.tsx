import React from "react";
import { useDeployments } from "../hooks/useDeployments";
import DeploymentProgress from "./DeploymentProgress";

const DeploymentList: React.FC = () => {
  const { data: deployments, isLoading, error } = useDeployments();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
        <span className="ml-2 text-gray-600">Loading deployments...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <p className="text-red-700">
          Error loading deployments. Please try again.
        </p>
      </div>
    );
  }

  if (!deployments || deployments.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No deployments found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {deployments.map((deployment) => (
        <DeploymentProgress key={deployment.id} deployment={deployment} />
      ))}
    </div>
  );
};

export default DeploymentList;
