import type { Metadata } from "next";
import { fetchServer } from "@/lib/fetch-server";
import WatchClient from "./WatchClient";

interface Props {
  params: Promise<{ film_id: string; episode_index: string }>;
}

async function getFilmData(filmId: string) {
  const res = await fetchServer<{
    data: { drama: any; episodes: any[] };
  }>(`/api/moviebox/${filmId}`);
  return res?.data ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { film_id, episode_index } = await params;
  const data = await getFilmData(film_id);
  const film = data?.drama;
  const episode = data?.episodes?.find(
    (e: any) => e.episode_index === parseInt(episode_index, 10)
  );

  if (!film || !episode) {
    return { title: "Episode Not Found" };
  }

  const title = `${episode.episode_name} — ${film.title}`;
  const description = `Watch ${film.title} ${episode.episode_name} streaming free on Filmix.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "video.episode",
      ...(film.cover_url && {
        images: [
          {
            url: film.cover_url,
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
      ...(film.cover_url && { images: [film.cover_url] }),
    },
  };
}

export default async function WatchPage({ params }: Props) {
  const { film_id, episode_index } = await params;
  return (
    <WatchClient
      filmId={film_id}
      episodeIndex={parseInt(episode_index, 10)}
    />
  );
}
