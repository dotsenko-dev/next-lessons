import { createUser } from "@/actions/user";

export default function Home() {
  return (
    <div>
      <form action={createUser}>
        <div>
          <input type="text" name="name" placeholder="Name" />
        </div>

        <div>
          <input type="text" name="email" placeholder="EMail" />
        </div>

        <div>
          <input type="text" name="password" placeholder="Password" />
        </div>

        <button type="submit">send</button>
      </form>
      <h1>Home Page</h1>
    </div>
  );
}
