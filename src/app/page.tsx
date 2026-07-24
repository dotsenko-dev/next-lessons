import Form from "next/form";

export default function Home() {
  return (
    <div>
      {/* <form action={"/submit"}>
        <input type="text" name={"name"} />
        <button>send</button>
      </form> */}

      <Form action={"/submit"}>
        <input type="text" name="name" />
        <button>send</button>
      </Form>
      <h1>Home Page</h1>
    </div>
  );
}
