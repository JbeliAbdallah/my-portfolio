// Shared by the browser, which checks a file first, and the server.

// Vercel refuses requests above 4.5 MB, so the limit stays just under it.
export const MAX_UPLOAD_MB = 4;

export const uploadKinds = {
  image: {
    extensions: ["jpg", "jpeg", "png", "webp", "gif", "avif", "svg"],
    accept:
      "image/jpeg,image/png,image/webp,image/gif,image/avif,image/svg+xml",
  },
  pdf: { extensions: ["pdf"], accept: "application/pdf" },
};

export type UploadKind = keyof typeof uploadKinds;
