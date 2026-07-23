import { CommentDetailsComponent } from "@/components/comments/CommentDetailsComponent";
import { Metadata } from "next";
import { SearchParams } from "next/dist/server/request/search-params";

type PropsType = {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
};

export const generateMetadata = async ({
  params,
}: PropsType): Promise<Metadata> => {
  const { id } = await params;
  return { title: `Comment ID: ${id}` };
};

const CommentPage = ({ searchParams }: PropsType) => {
  return (
    <div>
      <CommentDetailsComponent searchParams={searchParams} />
    </div>
  );
};

export default CommentPage;
