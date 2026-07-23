import { IComment } from "@/models/comment/IComment";
import { SearchParams } from "next/dist/server/request/search-params";

type PropsType = {
  searchParams: Promise<SearchParams>;
};

export const CommentDetailsComponent = async ({ searchParams }: PropsType) => {
  const { data } = await searchParams;
  let comment: IComment | null = null;

  if (typeof data === "string") {
    comment = JSON.parse(data);
  }

  if (!comment) return <div>Не вдалося знайти такого коментаря</div>;

  return (
    <div>
      <p>ID: {comment.id}</p>
      <p>Name: {comment.name}</p>
      <p>Body: {comment.body}</p>
    </div>
  );
};
