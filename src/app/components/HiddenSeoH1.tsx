import { seo } from "@/app/seo";

type HiddenSeoH1Props = {
  path?: string;
  text?: string;
};

export function HiddenSeoH1({ path, text }: HiddenSeoH1Props) {
  const h1 = text ?? (path ? seo[path]?.h1 : undefined);

  if (!h1) {
    return null;
  }

  return (
    <h1
      style={{
        position: "absolute",
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        border: 0,
      }}
    >
      {h1}
    </h1>
  );
}
