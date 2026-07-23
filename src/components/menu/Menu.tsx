import Link from "next/link";

const Menu = () => {
  return (
    <ul>
      <li>
        <Link href={"/"}>Home</Link>
      </li>

      <li>
        <Link href={"/about"}>Apout</Link>
      </li>

      <li>
        <Link href={"/contacts"}>contacts</Link>
      </li>

      <li>
        <Link href={"/users"}>users</Link>
      </li>
    </ul>
  );
};

export default Menu;
