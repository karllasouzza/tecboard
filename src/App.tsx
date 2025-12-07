import "./App.css";
import Banner from "./components/banner";
import Footer from "./components/footer";
import FormEvents from "./components/form-events";
import Header from "./components/header";
import ThemeSection from "./components/theme-section";

function App() {
  return (
    <main className="w-full h-full flex flex-col items-center justify-center bg-gray-950">
      <Header />
      <Banner />
      <FormEvents />
      <ThemeSection />
      <Footer />
    </main>
  );
}

export default App;
