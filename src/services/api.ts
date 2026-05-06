import type { CatApiResponse, CatImageData } from "../types/cat";

const CAT_ENDPOINT = "https://api.freeapi.app/api/v1/public/cats/cat/random";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

export async function fetchRandomCat(): Promise<CatImageData> {
  const response = await fetch(CAT_ENDPOINT);

  if (!response.ok) {
    throw new Error("Unable to load a cat image. Please try again.");
  }

  const json: unknown = await response.json();

  if (!isRecord(json)) {
    throw new Error("The cat response was not valid.");
  }

  const apiResponse = json as CatApiResponse;
  const data = apiResponse.data;
  const imageUrl = getString(data?.image) ?? getString(data?.imageUrl) ?? getString(data?.url);

  if (!imageUrl) {
    throw new Error("The cat image was missing from the response.");
  }

  return {
    id: getString(data?._id) ?? getString(data?.id) ?? imageUrl,
    imageUrl,
    title: getString(data?.name) ?? "Random cat",
  };
}
