import React from "react";
import DeploymentList from "../components/DeploymentList";

const Deployments: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        {/* Header */}
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            IoT Device Deployments
          </h1>
          <p className="text-muted-foreground">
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
