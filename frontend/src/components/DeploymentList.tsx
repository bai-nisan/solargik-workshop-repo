import React from "react";
import { useDeployments } from "../hooks/useDeployments";
import DeploymentProgress from "./DeploymentProgress";
import { Alert, AlertDescription } from "./ui/alert";
import { Skeleton } from "./ui/skeleton";
import { AlertCircle, Loader2 } from "lucide-react";

const DeploymentList: React.FC = () => {
  const { data: deployments, isLoading, error } = useDeployments();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2 text-muted-foreground">
            Loading deployments...
          </span>
        </div>
        {/* Loading skeletons */}
        {[...Array(3)].map((_, i) => (
          <div key={i} className="p-6 rounded-lg border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-2 w-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Error loading deployments. Please try again.
        </AlertDescription>
      </Alert>
    );
  }

  if (!deployments || deployments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No deployments found.</p>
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
