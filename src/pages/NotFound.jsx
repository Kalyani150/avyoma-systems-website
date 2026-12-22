import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page Not Found', 'The page you are looking for could not be found.');
  return (
    <section className="not-found">
      <div className="container">
        <span className="not-found__code">404</span>
        <h1>Page not found</h1>
        <p>The page you are looking for doesn't exist or has been moved.</p>
        <div className="btn-row btn-row--center">
          <Link to="/" className="btn btn--primary">Back to Home</Link>
          <Link to="/contact" className="btn btn--outline">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
