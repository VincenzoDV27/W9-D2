import Header from "./components/fixedComponents/Header";
import Footer from "./components/fixedComponents/Footer";
import Welcome from "./components/Welcome";
import BookList from "./components/Books";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Welcome />
        <BookList />
      </main>
      <Footer />
    </>
  );
};

export default App;
