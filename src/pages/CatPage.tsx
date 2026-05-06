import { useEffect, useState } from "react";
import { CatImage } from "../components/CatImage";
import { ErrorState } from "../components/ErrorState";
import { Loader } from "../components/Loader";
import { RefreshButton } from "../components/RefreshButton";
import { fetchRandomCat } from "../services/api";
import type { CatImageData } from "../types/cat";

export function CatPage() {
  const [cat, setCat] = useState<CatImageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadCat() {
    setIsLoading(true);
    setError(null);

    try {
      const nextCat = await fetchRandomCat();
      setCat(nextCat);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to load a cat image.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let shouldUpdate = true;

    fetchRandomCat()
      .then((nextCat) => {
        if (shouldUpdate) {
          setCat(nextCat);
        }
      })
      .catch((caughtError: unknown) => {
        if (!shouldUpdate) {
          return;
        }

        setError(caughtError instanceof Error ? caughtError.message : "Unable to load a cat image.");
      })
      .finally(() => {
        if (shouldUpdate) {
          setIsLoading(false);
        }
      });

    return () => {
      shouldUpdate = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#eef6f4] px-5 py-10">
      <section className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-800">
              CatScope
            </p>
            <h1 className="mt-3 text-4xl font-bold text-slate-950">A fresh frame every time.</h1>
          </div>
          <RefreshButton disabled={isLoading} onClick={loadCat} />
        </div>

        {isLoading && <Loader label="Loading cat image" />}
        {error && !isLoading && <ErrorState message={error} onRetry={loadCat} />}
        {!isLoading && !error && cat && <CatImage key={cat.id} cat={cat} />}
        {!isLoading && !error && !cat && (
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-slate-600">
            No cat image is available right now.
          </div>
        )}
      </section>
    </main>
  );
}
