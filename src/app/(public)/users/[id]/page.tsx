import { UserDetailsComponent } from "@/components/users/UserDetailsComponent";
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

  return { title: `User ID: ${id}` };
};

const UserPage = async ({ searchParams }: PropsType) => {
  return (
    <div>
      <UserDetailsComponent searchParams={searchParams} />
    </div>
  );
};

export default UserPage;
