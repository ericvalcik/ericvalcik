import type { Metadata } from "next";

export const metadata: Metadata = { title: "Writing" };

export default function Writing() {
  return (
    <>
      <div className="post">
        <h2>A placeholder essay</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident.
        </p>
      </div>

      <div className="post">
        <h2>Another short post</h2>
        <p>
          Sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>
    </>
  );
}
