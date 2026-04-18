import React from 'react';
import { Card } from '../components/Common';
import { Sidebar } from '../components/Navbar';

export const NotFound = () => {
  return (
    <Sidebar>
      <div className="p-8">
        <Card className="text-center py-12">
          <p className="text-6xl mb-4">404</p>
          <h1 className="text-3xl font-bold mb-2">Page Not Found</h1>
          <p className="text-gray-600">The page you're looking for doesn't exist.</p>
        </Card>
      </div>
    </Sidebar>
  );
};
