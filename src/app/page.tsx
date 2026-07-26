import { getUsers, saveUser } from "@/server-actions/server.actions";
import Form from "next/form";

export default async function Home() {
  const usersArray = await getUsers();

  return (
    <div>
      {/* <form action={"/submit"}>
        <input type="text" name={"name"} />
        <button>send</button>
      </form> */}

      <Form action={saveUser}>
        <input type="text" name="name" />
        <button>send</button>
      </Form>
      <h1>Home Page</h1>

      {usersArray.map((user) => (
        <div key={user.id}>Name: {user.name}</div>
      ))}
    </div>
  );
}
