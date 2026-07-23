import { PostDetailsComponent } from "@/components/posts/PostDetailsComonent";
import { Metadata } from "next";
import { SearchParams } from "next/dist/server/request/search-params";

type PropsType = {
  searchParams: Promise<SearchParams>;
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({
  params,
}: PropsType): Promise<Metadata> => {
  const { id } = await params;
  return { title: `Post ID: ${id}` };
};

const PostPage = ({ searchParams }: PropsType) => {
  return (
    <div>
      <PostDetailsComponent searchParams={searchParams} />
    </div>
  );
};

export default PostPage;
