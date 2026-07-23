import { IPost } from "@/models/post/IPost";
import { SearchParams } from "next/dist/server/request/search-params";

type PropsType = {
  searchParams: Promise<SearchParams>;
};

export const PostDetailsComponent = async ({ searchParams }: PropsType) => {
  const { data } = await searchParams;
  let post: IPost | null = null;

  if (typeof data === "string") {
    post = JSON.parse(data);
  }

  if (!post) return <div>Не знайдено такого посту</div>;

  return (
    <div>
      <p>ID: {post.id}</p>
      <p>Body: {post.body}</p>
    </div>
  );
};
