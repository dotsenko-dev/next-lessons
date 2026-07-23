import { commentService } from "@/api/services/comment.service";
import { CommentComponent } from "./CommentComponent";

export const CommentsComponent = async () => {
  const comments = await commentService.getAll();

  return (
    <div>
      {comments.map((comment) => (
        <CommentComponent comment={comment} key={comment.id} />
      ))}
    </div>
  );
};
