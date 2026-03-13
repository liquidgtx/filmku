import type { Metadata } from "next";
import { fetchServer } from "@/lib/fetch-server";
import DramaDetailClient from "./DramaDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

async function getDrama(id: string) {
  const res = await fetchServer<{ data: { drama: any; episodes: any[] } }>(
    `/api/dramas/${id}`
  );
  return res?.data?.drama ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const drama = await getDrama(id);

  if (!drama) {
    return { title: "Drama Tidak Ditemukan" };
  }

  const title = drama.title;
  const description =
    drama.introduction?.slice(0, 160) ||
    `Tonton ${drama.title} — ${drama.chapter_count} episode tersedia di Dramix.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "video.tv_show",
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

export default async function DramaDetailPage({ params }: Props) {
  const { id } = await params;
  return <DramaDetailClient id={id} />;
}
