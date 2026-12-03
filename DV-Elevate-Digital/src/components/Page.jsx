import { Suspense } from "react";
import { componentFor } from "../pageLoader";
export default function Page({ name, ...props }) {
  const Component = componentFor(name);
  return (
    <Suspense
      fallback={
        <div className="container-x section-pad" role="status">
          Loading page…
        </div>
      }
    >
      <Component {...props} />
    </Suspense>
  );
}
