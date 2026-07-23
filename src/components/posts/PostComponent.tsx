import { IPost } from "@/models/post/IPost";
import Link from "next/link";

type PostPropType = {
  post: IPost;
};

export const PostComponent = ({ post }: PostPropType) => {
  return (
    <div>
      <Link
        href={{
          pathname: `/posts/${post.id}`,
          query: { data: JSON.stringify(post) },
        }}
      >
        {post.id} {post.title}
      </Link>
    </div>
  );
};
