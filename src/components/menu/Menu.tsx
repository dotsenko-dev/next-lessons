import { API_ENDPOINTS } from "@/constants/api-endpoints";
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
        <Link href={`/${API_ENDPOINTS.USERS}`}>users</Link>
      </li>
    </ul>
  );
};

export default Menu;
