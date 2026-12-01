import { useEffect, useState } from "react";
import Home from "./pages/home.jsx";
import Loading from "./components/common/Loading.jsx";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading ? <Loading /> : <Home />}
    </>
  );
}

export default App;