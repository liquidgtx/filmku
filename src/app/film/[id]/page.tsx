import type { Metadata } from "next";
import { fetchServer } from "@/lib/fetch-server";
import FilmDetailClient from "./FilmDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

async function getFilm(id: string) {
  const res = await fetchServer<{ data: { drama: any; episodes: any[] } }>(
    `/api/moviebox/${id}`
  );
  return res?.data?.drama ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const film = await getFilm(id);

  if (!film) {
    return { title: "Film Not Found" };
  }

  const title = film.title;
  const description =
    film.introduction?.slice(0, 160) ||
    `Watch ${film.title} — ${film.chapter_count} episodes available on Filmix.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "video.tv_show",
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

export default async function FilmDetailPage({ params }: Props) {
  const { id } = await params;
  return <FilmDetailClient id={id} />;
}
