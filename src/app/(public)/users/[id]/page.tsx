type Props = {
  params: { id: string };
};

export default async function UserPage({ params }: Props) {
  const { id } = await params;

  return <div>User page content, id: {id}</div>;
}
