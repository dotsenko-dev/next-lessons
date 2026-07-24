import { UserDetailsComponent } from "@/components/users/UserDetailsComponent";
import { Metadata } from "next";
import { SearchParams } from "next/dist/server/request/search-params";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  return { title: "User ID: " + id };
};

export default async function UserPage({ searchParams }: Props) {
  return (
    <div>
      <UserDetailsComponent searchParams={searchParams} />
    </div>
  );
}
