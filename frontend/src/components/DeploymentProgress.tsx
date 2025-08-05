import React from "react";
import { Deployment, DeploymentStatus, DeploymentStepStatus } from "../types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { AlertTriangle } from "lucide-react";

interface DeploymentProgressProps {
  deployment: Deployment;
}

const DeploymentProgress: React.FC<DeploymentProgressProps> = ({
  deployment,
}) => {
  const getStatusVariant = (status: DeploymentStatus) => {
    switch (status) {
      case DeploymentStatus.Pending:
        return "secondary";
      case DeploymentStatus.InProgress:
        return "default";
      case DeploymentStatus.Completed:
        return "default";
      case DeploymentStatus.Failed:
        return "destructive";
      case DeploymentStatus.Cancelled:
        return "outline";
      default:
        return "secondary";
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
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle>
              Deployment to{" "}
              {deployment.device?.name || `Device ${deployment.deviceId}`}
            </CardTitle>
            <CardDescription>
              Firmware: {deployment.firmwareVersion}
            </CardDescription>
          </div>
          <Badge variant={getStatusVariant(deployment.status)}>
            {getStatusText(deployment.status)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-muted-foreground">
              {deployment.progressPercentage}%
            </span>
          </div>
          <Progress value={deployment.progressPercentage} className="w-full" />
        </div>

        {/* Description */}
        {deployment.description && (
          <div>
            <p className="text-sm text-muted-foreground">
              {deployment.description}
            </p>
          </div>
        )}

        {/* Error Message */}
        {deployment.errorMessage && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{deployment.errorMessage}</AlertDescription>
          </Alert>
        )}

        {/* Deployment Steps */}
        {deployment.steps && deployment.steps.length > 0 && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium">Deployment Steps</h4>
            <div className="space-y-3">
              {deployment.steps
                .sort((a, b) => a.order - b.order)
                .map((step) => (
                  <div key={step.id} className="flex items-start space-x-3">
                    <span className="text-lg mt-0.5">
                      {getStepIcon(step.status)}
                    </span>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <span
                          className={`font-medium text-sm ${getStepStatusColor(
                            step.status
                          )}`}
                        >
                          {step.name}
                        </span>
                        {step.status === DeploymentStepStatus.InProgress && (
                          <span className="animate-spin">🔄</span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                      {step.errorMessage && (
                        <Alert variant="destructive" className="mt-2">
                          <AlertDescription className="text-xs">
                            {step.errorMessage}
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="border-t pt-6">
        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground w-full">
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
      </CardFooter>
    </Card>
  );
};

export default DeploymentProgress;
