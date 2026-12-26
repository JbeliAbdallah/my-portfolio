"use client";

import { useState } from "react";
import { TextField } from "./fields";

const toSlug = (title: string) =>
  title
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Title and short name. The short name follows the title until it is edited. */
export default function TitleAndSlug({
  title = "",
  slug,
}: {
  title?: string;
  slug?: string;
}) {
  const [value, setValue] = useState(slug ?? "");
  const [follows, setFollows] = useState(slug === undefined);

  return (
    <>
      <TextField
        label="Title"
        name="title"
        required
        maxLength={100}
        defaultValue={title}
        onChange={(event) => {
          if (follows) setValue(toSlug(event.target.value));
        }}
      />
      <TextField
        label="Short name"
        name="slug"
        required
        maxLength={100}
        value={value}
        onChange={(event) => {
          setFollows(false);
          setValue(event.target.value);
        }}
        hint="A unique name made of small letters, numbers and hyphens."
      />
    </>
  );
}
