import { IComment } from "@/models/comment/IComment";
import Link from "next/link";

type CommentPropsType = {
  comment: IComment;
};

export const CommentComponent = ({ comment }: CommentPropsType) => {
  return (
    <div>
      <Link
        href={{
          pathname: `/comments/${comment.id}`,
          query: { data: JSON.stringify(comment) },
        }}
      >
        {comment.id} {comment.name}
      </Link>
    </div>
  );
};
