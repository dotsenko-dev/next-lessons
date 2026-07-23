import { postService } from "@/api/services/post.sercice";
import { PostComponent } from "./PostComponent";

export const PostsComponent = async () => {
  const posts = await postService.getAll();

  return (
    <div>
      {posts.map((post) => (
        <PostComponent post={post} key={post.id} />
      ))}
    </div>
  );
};
