import { Metadata } from "next";
import { SearchParams } from "next/dist/server/request/search-params";

type PropsType = {
  searchParams: Promise<SearchParams>;
};

export const generateMetadata = async (): Promise<Metadata> => {
  return { title: "Submit Page" };
};

const SubmitPage = async ({ searchParams }: PropsType) => {
  const { name } = await searchParams;

  return <div>submit page {name}</div>;
};

export default SubmitPage;
