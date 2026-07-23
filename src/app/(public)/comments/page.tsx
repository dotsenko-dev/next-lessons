import { CommentsComponent } from "@/components/comments/CommentsComponent";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  return { title: "Comments Page" };
};

const CommentsPage = () => {
  return (
    <div>
      <CommentsComponent />
    </div>
  );
};

export default CommentsPage;
