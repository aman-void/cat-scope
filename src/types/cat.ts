export interface CatImageData {
  id: string;
  imageUrl: string;
  title: string;
}

export interface CatApiData {
  _id?: string | null;
  id?: string | number | null;
  image?: string | null;
  imageUrl?: string | null;
  url?: string | null;
  name?: string | null;
}

export interface CatApiResponse {
  data?: CatApiData | null;
  message?: string;
  success?: boolean;
}
