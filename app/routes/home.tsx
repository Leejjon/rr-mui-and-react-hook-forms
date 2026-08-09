import type { Route } from "./+types/home";
import {Form} from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

// export async function clientAction({
//   request,
// }: Route.ClientActionArgs) {
//   console.log("Boe");
//   return {};
// }

export async function action({
  request,
}: Route.ActionArgs) {
  // let formData = await request.formData();
  console.log("Hello from the server");
  return {};
}


export default function Home({ actionData, }: Route.ComponentProps) {
  return <main className="flex items-center justify-center pt-16 pb-4">
    <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
      <header className="flex flex-col items-center gap-9">
        Just some form test
      </header>
      <div className="max-w-[300px] w-full space-y-6 px-4">
        <Form action="/?index" method="post">
          <input type="text" name="field" />
          <input type="text" name="field2" />
          <input type="text" name="field3" />
          <button type="submit">Submit</button>
        </Form>
      </div>
      <div>
        ActionData: {JSON.stringify(actionData)}
      </div>
    </div>
  </main>;
}
