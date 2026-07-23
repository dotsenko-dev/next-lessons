import { PostsComponent } from "@/components/posts/PostsComponent";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  return { title: `Posts Page` };
};

const PostsPage = () => {
  return (
    <div>
      <PostsComponent />
    </div>
  );
};

export default PostsPage;
