import { Header } from '../component/Header';
import './ErrorPage.css';
export function ErrorPage(){
  return (
    <>
      <title>404 Page Not Found</title>
      <link rel="icon" type="image/svg+xml" href="Error-icon.webp" />
      <Header />
      <div className="not-found-message">
        Page not found
      </div>
    </>
  );
}