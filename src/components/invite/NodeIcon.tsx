import type { NodeId } from "@/lib/program";

/** Иконки-УГО в поле 48×48, только тонкие линии. */
export function NodeIcon({ id }: { id: NodeId }) {
  switch (id) {
    case "kr":
      return (
        <>
          <path d="M16 5h16l-2 15a6 6 0 0 1-12 0z" />
          <path d="M17.3 14h13.4" />
          <path d="M24 26v13M16 41h16" />
          <circle cx="22" cy="19" r="0.9" />
          <circle cx="26" cy="17" r="0.9" />
          <circle cx="24" cy="9" r="0.9" />
        </>
      );
    case "fs":
      return (
        <>
          <rect x="6" y="16" width="36" height="23" rx="2" />
          <path d="M17 16l3-5h8l3 5" />
          <circle cx="24" cy="27.5" r="7.5" />
          <circle cx="24" cy="27.5" r="3.5" />
          <path d="M35 21h3" />
          <path d="M40 6l1.2 3 3 1.2-3 1.2L40 14.4l-1.2-3-3-1.2 3-1.2z" />
        </>
      );
    case "ga":
      return (
        <>
          <circle cx="24" cy="6.5" r="3.2" />
          <path d="M18.5 12.5h11l-1.2 9-1.3 4-.8 11.5h-4.4l-.8-11.5-1.3-4z" />
          <path d="M21 17h6M24 17v9" />
          <path d="M18 37h12v3H18zM15 40h18v4H15z" />
        </>
      );
    case "tb":
      return (
        <>
          <circle cx="24" cy="24" r="11" />
          <circle cx="24" cy="24" r="6" />
          <path d="M6 8v8a2.5 2.5 0 0 0 5 0V8M8.5 8v32" />
          <path d="M40 40V8c-3.5 3-4 9-3 15h3" />
        </>
      );
    case "ak":
      return (
        <>
          <path d="M33 4l4 3-2 3" />
          <path d="M35 10L29 31c-1.5 6-9 8-13 4s-3-9-5-12" />
          <path d="M31 9l-6 21c-.8 3-4 4-6 2s-2-6-3-9" />
          <path d="M7 19l9 4" />
          <circle cx="30.5" cy="17" r="1.3" />
          <circle cx="29" cy="22" r="1.3" />
          <circle cx="27.5" cy="27" r="1.3" />
        </>
      );
  }
}
