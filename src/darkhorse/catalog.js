export const VIDEO_MODELS = [
  { id: "wan/3-0-video", family: "WAN", name: "WAN 3.0", kind: "wan", res: ["480P", "720P", "1080P", "2K", "4K"], aspects: ["16:9", "9:16", "1:1", "4:3", "3:4"], dur: [3, 30] },
  { id: "wan/2-6-video", family: "WAN", name: "Wan 2.6", kind: "wan", res: ["720P", "1080P"], aspects: ["16:9", "9:16", "1:1"], dur: [5, 15] },
  { id: "bytedance/seedance-2", family: "Seedance", name: "Seedance 2.0", kind: "seedance", res: ["480p", "720p", "1080p"], aspects: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], dur: [4, 15] },
  { id: "bytedance/seedance-2-fast", family: "Seedance", name: "Seedance 2.0 Fast", kind: "seedance", res: ["480p", "720p", "1080p"], aspects: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], dur: [4, 15] },
  { id: "bytedance/seedance-2-mini", family: "Seedance", name: "Seedance 2.0 Mini", kind: "seedance", res: ["480p", "720p"], aspects: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], dur: [4, 15] },
  { id: "bytedance/seedance-1.5-pro", family: "Seedance", name: "Seedance 1.5 Pro", kind: "seedance", res: ["480p", "720p", "1080p"], aspects: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], dur: [4, 12] },
  { id: "kling/v3-pro", family: "Kling", name: "Kling 3.0 Pro", kind: "kling", res: ["720p", "1080p", "4k"], aspects: ["16:9", "9:16", "1:1"], dur: [5, 10] },
  { id: "kling/v3-standard", family: "Kling", name: "Kling 3.0 Standard", kind: "kling", res: ["720p", "1080p"], aspects: ["16:9", "9:16", "1:1"], dur: [5, 10] },
  { id: "kling/v2-6", family: "Kling", name: "Kling 2.6", kind: "kling", res: ["720p", "1080p"], aspects: ["16:9", "9:16", "1:1"], dur: [5, 10] },
  { id: "kling/v2-5-turbo", family: "Kling", name: "Kling 2.5 Turbo", kind: "kling", res: ["720p", "1080p"], aspects: ["16:9", "9:16", "1:1"], dur: [5, 10] },
  { id: "kling/v2-1-standard", family: "Kling", name: "Kling Motion 2.1", kind: "kling", res: ["720p"], aspects: ["16:9", "9:16", "1:1"], dur: [5, 10] },
  { id: "veo3", family: "Veo", name: "Veo 3.1 Quality", kind: "veo", res: ["720p", "1080p", "4k"], aspects: ["16:9", "9:16"], dur: [8, 8] },
  { id: "veo3_fast", family: "Veo", name: "Veo 3.1 Fast", kind: "veo", res: ["720p", "1080p"], aspects: ["16:9", "9:16"], dur: [8, 8] },
  { id: "grok-imagine/video", family: "Grok", name: "Grok Imagine Video", kind: "grok", res: ["480p", "720p"], aspects: ["16:9", "9:16", "1:1", "3:2", "2:3"], dur: [6, 10] },
  { id: "hailuo/2-3-image-to-video-pro", family: "Hailuo", name: "Hailuo 2.3 Pro", kind: "generic", res: ["768p", "1080p"], aspects: ["16:9", "9:16"], dur: [6, 10] },
];

export const IMAGE_MODELS = [
  { id: "nano-banana-pro", family: "Nano Banana", name: "Nano Banana Pro", kind: "image", res: ["1K", "2K", "4K"], aspects: ["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"] },
  { id: "google/nano-banana", family: "Nano Banana", name: "Nano Banana", kind: "image", res: ["1K", "2K"], aspects: ["1:1", "16:9", "9:16", "4:3", "3:4"] },
  { id: "grok-imagine/image", family: "Grok", name: "Grok Imagine", kind: "image", res: ["1K", "2K"], aspects: ["1:1", "16:9", "9:16", "3:2", "2:3"] },
  { id: "bytedance/seedream-v4", family: "Seedream", name: "Seedream 4.5", kind: "image", res: ["1K", "2K", "4K"], aspects: ["1:1", "16:9", "9:16", "4:3", "3:4"] },
  { id: "flux-2/pro-text-to-image", family: "Flux", name: "Flux 2", kind: "image", res: ["1K", "2K"], aspects: ["1:1", "16:9", "9:16", "4:3", "3:4"] },
  { id: "qwen/image", family: "Qwen", name: "Qwen Image", kind: "image", res: ["1K", "2K"], aspects: ["1:1", "16:9", "9:16"] },
  { id: "ideogram/v3", family: "Ideogram", name: "Ideogram V3", kind: "image", res: ["1K", "2K"], aspects: ["1:1", "16:9", "9:16", "4:3", "3:4"] },
  { id: "gpt-image/1.5", family: "GPT", name: "GPT Image 1.5", kind: "image", res: ["1K", "2K"], aspects: ["1:1", "16:9", "9:16"] },
  { id: "google/imagen4", family: "Imagen", name: "Imagen 4", kind: "image", res: ["1K", "2K"], aspects: ["1:1", "16:9", "9:16", "4:3", "3:4"] },
];

export function findModel(id) {
  return VIDEO_MODELS.find((m) => m.id === id) || IMAGE_MODELS.find((m) => m.id === id) || null;
}

export function familiesOf(list) {
  const seen = [];
  for (const m of list) if (!seen.includes(m.family)) seen.push(m.family);
  return seen;
}

function cleanList(items) {
  return (items || []).map((x) => String(x?.url || "").trim()).filter(Boolean);
}

export function buildModelPayload(s, seed) {
  const model = String(s.model || "").trim() || "wan/3-0-video";
  const meta = findModel(model);
  const prompt = s.promptFlat || "";
  const first = s.first?.url?.trim() || "";
  const last = s.last?.url?.trim() || "";
  const images = cleanList(s.refImages);
  const videos = cleanList(s.refVideos);
  const audios = cleanList(s.refAudios);
  const links = cleanList(s.refLinks);
  const files = cleanList(s.refFiles);
  const imageMode = s.genKind === "image" || meta?.kind === "image";

  if (imageMode) {
    return {
      model,
      input: {
        prompt,
        aspect_ratio: s.aspect,
        resolution: s.resolution,
        image_size: s.aspect,
        image_urls: images,
        seed,
      },
    };
  }

  if (meta?.kind === "kling") {
    const input = {
      prompt,
      duration: String(Number(s.duration) >= 8 ? 10 : 5),
      aspect_ratio: s.aspect,
      sound: Boolean(s.audio),
      seed,
    };
    if (first || images[0]) input.image_url = first || images[0];
    if (last) input.tail_image_url = last;
    return { model, input };
  }

  if (meta?.kind === "veo") {
    return {
      model,
      input: {
        prompt,
        aspect_ratio: s.aspect === "9:16" ? "9:16" : "16:9",
        imageUrls: first ? [first] : images.slice(0, 1),
        seeds: seed,
        enableTranslation: false,
      },
    };
  }

  const resolution = meta?.kind === "wan" ? s.resolution : String(s.resolution).toLowerCase();
  return {
    model,
    input: {
      prompt,
      first_frame_url: first || null,
      last_frame_url: last || null,
      reference_image_urls: images,
      reference_video_urls: videos,
      reference_audio_urls: audios,
      reference_link_urls: links,
      reference_file_urls: files,
      resolution,
      aspect_ratio: s.aspect,
      duration: Number(s.duration) || 8,
      audio: Boolean(s.audio),
      generate_audio: Boolean(s.audio),
      nsfw_checker: Boolean(s.nsfw),
      seed,
    },
  };
}
