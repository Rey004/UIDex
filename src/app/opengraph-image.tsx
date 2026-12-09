import {
  META_IMAGE_SIZE,
  renderUidexMetaImage,
} from "@/lib/og/render-meta-image";

export const alt =
  "uidex — UI libraries, Design Skills, and public MCP toolkit for builders & AI agents.";
export const size = META_IMAGE_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderUidexMetaImage();
}
