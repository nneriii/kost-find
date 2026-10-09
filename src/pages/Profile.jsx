import Header from "../components/Header";
import Footer from "../components/Footer";

function Favorites() {
  return (
    <>
      <Header />

      <main>
        <section className="page-section">
          <header className="section-header">
            <p className="eyebrow">
              YOUR FAVORITES
            </p>

            <h1>
              Kost Favorit
            </h1>

            <p>
              Kost yang kamu simpan akan muncul
              di halaman ini.
            </p>
          </header>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Favorites;