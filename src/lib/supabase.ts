import { createClient } from "@supabase/supabase-js";
import type { Asset } from "../types/asset.type";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export function resolvePublicAssetUrl(_asset: Asset): string {
  // const { data } = supabase.storage.from(asset.bucket).getPublicUrl(asset.path);
  // return data.publicUrl;
  return "https://www.w3schools.com/images/w3schools_green.jpg";
}

export async function resolveAssetUrls(
  assets: Asset[],
  isPublic: boolean,
  expiresIn = 3600,
) {
  if (isPublic) {
    // public: cheap string construction
    return assets.map((asset) => {
      return resolvePublicAssetUrl(asset);
    });
  } else {
    // private: batch signed URLs
    const paths = assets.map((a) => a.path);
    const { data, error } = await supabase.storage
      .from(assets[0]?.bucket ?? "")
      .createSignedUrls(paths, expiresIn);

    if (error) throw error;

    return assets.map((asset, i) => ({
      ...asset,
      url: data[i]?.signedUrl ?? null,
    }));
  }
}

export default supabase;
