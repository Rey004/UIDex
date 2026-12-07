import {
  META_IMAGE_SIZE,
  renderUidexMetaImage,
} from "@/lib/og/render-meta-image";

export const alt =
  "uidex — Every UI library, indexed in one place. Curated UI directory.";
export const size = META_IMAGE_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderUidexMetaImage();
}
