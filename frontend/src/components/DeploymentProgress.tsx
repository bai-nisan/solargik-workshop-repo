import React from "react";
import { Deployment, DeploymentStatus, DeploymentStepStatus } from "../types";

interface DeploymentProgressProps {
  deployment: Deployment;
}

const DeploymentProgress: React.FC<DeploymentProgressProps> = ({
  deployment,
}) => {
  const getStatusColor = (status: DeploymentStatus) => {
    switch (status) {
      case DeploymentStatus.Pending:
        return "bg-gray-500";
      case DeploymentStatus.InProgress:
        return "bg-blue-500";
      case DeploymentStatus.Completed:
        return "bg-green-500";
      case DeploymentStatus.Failed:
        return "bg-red-500";
      case DeploymentStatus.Cancelled:
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: DeploymentStatus) => {
    switch (status) {
      case DeploymentStatus.Pending:
        return "Pending";
      case DeploymentStatus.InProgress:
        return "In Progress";
      case DeploymentStatus.Completed:
        return "Completed";
      case DeploymentStatus.Failed:
        return "Failed";
      case DeploymentStatus.Cancelled:
        return "Cancelled";
      default:
        return "Unknown";
    }
  };

  const getStepStatusColor = (status: DeploymentStepStatus) => {
    switch (status) {
      case DeploymentStepStatus.Pending:
        return "text-gray-500";
      case DeploymentStepStatus.InProgress:
        return "text-blue-500";
      case DeploymentStepStatus.Completed:
        return "text-green-500";
      case DeploymentStepStatus.Failed:
        return "text-red-500";
      case DeploymentStepStatus.Skipped:
        return "text-yellow-500";
      default:
        return "text-gray-500";
    }
  };

  const getStepIcon = (status: DeploymentStepStatus) => {
    switch (status) {
      case DeploymentStepStatus.Pending:
        return "⏳";
      case DeploymentStepStatus.InProgress:
        return "🔄";
      case DeploymentStepStatus.Completed:
        return "✅";
      case DeploymentStepStatus.Failed:
        return "❌";
      case DeploymentStepStatus.Skipped:
        return "⏭️";
      default:
        return "❓";
    }
  };

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Deployment to{" "}
            {deployment.device?.name || `Device ${deployment.deviceId}`}
          </h3>
          <p className="text-sm text-gray-600">
            Firmware: {deployment.firmwareVersion}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getStatusColor(
              deployment.status
            )}`}
          >
            {getStatusText(deployment.status)}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm text-gray-500">
            {deployment.progressPercentage}%
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${deployment.progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Description */}
      {deployment.description && (
        <div className="mb-6">
          <p className="text-sm text-gray-600">{deployment.description}</p>
        </div>
      )}

      {/* Error Message */}
      {deployment.errorMessage && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-700">{deployment.errorMessage}</p>
        </div>
      )}

      {/* Deployment Steps */}
      {deployment.steps && deployment.steps.length > 0 && (
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">
            Deployment Steps
          </h4>
          <div className="space-y-3">
            {deployment.steps
              .sort((a, b) => a.order - b.order)
              .map((step) => (
                <div key={step.id} className="flex items-center space-x-3">
                  <span className="text-lg">{getStepIcon(step.status)}</span>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`font-medium ${getStepStatusColor(
                          step.status
                        )}`}
                      >
                        {step.name}
                      </span>
                      {step.status === DeploymentStepStatus.InProgress && (
                        <span className="animate-spin">🔄</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{step.description}</p>
                    {step.errorMessage && (
                      <p className="text-sm text-red-600 mt-1">
                        {step.errorMessage}
                      </p>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Timestamps */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
          <div>
            <span className="font-medium">Started:</span>{" "}
            {new Date(deployment.startedAt).toLocaleString()}
          </div>
          {deployment.completedAt && (
            <div>
              <span className="font-medium">Completed:</span>{" "}
              {new Date(deployment.completedAt).toLocaleString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeploymentProgress;
