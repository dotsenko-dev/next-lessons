import Link from "next/link";

export const Menu = () => {
  return (
    <ul>
      <li>
        <Link href={"/"}>Home Page</Link>
      </li>

      <li>
        <Link href={"/cars"}>All cars</Link>
      </li>

      <li>
        <Link href={"/cars/create"}>Create car</Link>
      </li>
    </ul>
  );
};
