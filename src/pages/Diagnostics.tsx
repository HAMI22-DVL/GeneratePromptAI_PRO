import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Diagnostics() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Diagnostics & About</h1>
          <p className="mt-1 text-text-secondary">System information and diagnostics</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-text-muted">
            <div className="flex justify-between">
              <span>OS:</span>
              <span>Windows 10</span>
            </div>
            <div className="flex justify-between">
              <span>Node.js:</span>
              <span>v25.8.0</span>
            </div>
            <div className="flex justify-between">
              <span>Architecture:</span>
              <span>x64</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Application Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-text-muted">
            <div className="flex justify-between">
              <span>Version:</span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>Build Type:</span>
              <span>Development</span>
            </div>
            <Button variant="secondary" size="sm">View Logs</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}