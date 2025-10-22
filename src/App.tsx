import { Suspense } from "react";
import RegisterForm from "./lib/register-form/RegisterForm";

function App() {
  return (
    <>
      <Suspense fallback={<p>Loading...</p>}>
        <RegisterForm />
      </Suspense>
    </>
  );
}

export default App;
