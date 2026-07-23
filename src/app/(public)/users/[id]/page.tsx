import { Metadata } from "next";

type Props = {
  params: { id: string };
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  return { title: "User page title " + id };
};

export default async function UserPage({ params }: Props) {
  const { id } = await params;

  return <div>User page content, id: {id}</div>;
}
