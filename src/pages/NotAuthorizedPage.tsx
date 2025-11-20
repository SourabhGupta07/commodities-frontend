import React from 'react';
import { Link } from 'react-router-dom';

const NotAuthorizedPage: React.FC = () => {
  return (
    <div>
      <h2>Not authorized</h2>
      <p>You don&apos;t have permission to access this area.</p>
      <Link to="/products">Go to Products</Link>
    </div>
  );
};

export default NotAuthorizedPage;
