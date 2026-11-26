import type { Metadata } from "next";

export const metadata: Metadata = { title: "Questions" };

const QUESTIONS = [
  {
    q: "Why is lorem ipsum still the default placeholder text?",
    body: [
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit?",
    ],
    note: "Response to this question from Jane Doe.",
  },
  {
    q: "What makes some teams dramatically faster than others?",
    body: [
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.",
    ],
  },
  {
    q: "Why do some cities feel so much nicer to walk around than others?",
    body: [
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?",
    ],
  },
];

export default function Questions() {
  return (
    <>
      <p>
        Some questions that I find interesting. (
        <a href="mailto:hello@example.com">Pointers</a> to good readings are
        always welcome.)
      </p>

      <ul>
        {QUESTIONS.map((item) => (
          <li key={item.q}>
            <p>
              <b>{item.q}</b>
            </p>
            {item.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
            {item.note ? (
              <p>
                <i>{item.note}</i>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </>
  );
}
