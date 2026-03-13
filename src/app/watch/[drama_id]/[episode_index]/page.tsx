import type { Metadata } from "next";
import { fetchServer } from "@/lib/fetch-server";
import WatchClient from "./WatchClient";

interface Props {
  params: Promise<{ drama_id: string; episode_index: string }>;
}

async function getDramaData(dramaId: string) {
  const res = await fetchServer<{
    data: { drama: any; episodes: any[] };
  }>(`/api/dramas/${dramaId}`);
  return res?.data ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { drama_id, episode_index } = await params;
  const data = await getDramaData(drama_id);
  const drama = data?.drama;
  const episode = data?.episodes?.find(
    (e: any) => e.episode_index === parseInt(episode_index, 10)
  );

  if (!drama || !episode) {
    return { title: "Episode Tidak Ditemukan" };
  }

  const title = `${episode.episode_name} — ${drama.title}`;
  const description = `Tonton ${drama.title} ${episode.episode_name} streaming gratis di Dramix.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "video.episode",
      ...(drama.cover_url && {
        images: [
          {
            url: drama.cover_url,
            width: 480,
            height: 720,
            alt: title,
          },
        ],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(drama.cover_url && { images: [drama.cover_url] }),
    },
  };
}

export default async function WatchPage({ params }: Props) {
  const { drama_id, episode_index } = await params;
  return (
    <WatchClient
      dramaId={drama_id}
      episodeIndex={parseInt(episode_index, 10)}
    />
  );
}
