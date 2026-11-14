
import { Suspense } from "react";
import Back from "./components/Back";
import Home from "./components/Home";

export default function HomePage() {
  return (
    <>
      <Back />
      <Suspense fallback={null}>
        <Home />
      </Suspense>
    </>
  );
}
