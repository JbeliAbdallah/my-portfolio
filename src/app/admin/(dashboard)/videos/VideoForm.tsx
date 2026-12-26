import AdminForm from "@/components/admin/AdminForm";
import FileField from "@/components/admin/FileField";
import {
  Checkbox,
  TextArea,
  TextField,
  dateValue,
} from "@/components/admin/fields";
import type { Video } from "@/generated/prisma/client";
import { createVideo, updateVideo } from "./actions";

/** Used to add a video, and to edit one when it is given. */
export default function VideoForm({ video }: { video?: Video }) {
  return (
    <AdminForm
      action={video ? updateVideo.bind(null, video.id) : createVideo}
      submitLabel={video ? "Save changes" : "Add video"}
      cancelHref="/admin/videos"
    >
      <TextField
        label="Title"
        name="title"
        required
        maxLength={100}
        defaultValue={video?.title}
      />
      <TextField
        label="YouTube link"
        name="youtubeUrl"
        type="url"
        required
        defaultValue={video?.youtubeUrl}
        placeholder="https://www.youtube.com/watch?v="
      />
      <TextArea
        label="Description"
        name="description"
        defaultValue={video?.description ?? ""}
      />
      <FileField
        label="Picture"
        name="thumbnail"
        current={video?.thumbnailUrl}
      />
      <TextField
        label="Publication date"
        name="publishedAt"
        type="date"
        defaultValue={dateValue(video?.publishedAt)}
      />
      <Checkbox
        label="Show on the website"
        name="isVisible"
        defaultChecked={video?.isVisible ?? true}
      />
    </AdminForm>
  );
}
