import Header from "@/components/Header";
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap not-found">
        <p>404 / Page not found</p>
        <h1>Back to the work.</h1>
        <p>This page is unavailable. The portfolio is a good place to start.</p>
        <a href="/" className="button primary">
          View portfolio ↗
        </a>
      </main>
    </>
  );
}
