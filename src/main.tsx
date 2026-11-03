import LenisProvider from "./components/LenisProvider";
import App from "./App";

function Root() {
  return (
    <LenisProvider>
      <App />
    </LenisProvider>
  );
}

export default Root;
