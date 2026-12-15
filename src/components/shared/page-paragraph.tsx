import { ReactNode } from "react";

export  function PageParagraph({children}:{children:ReactNode}) {
  return (
    <p className="text-justify text-sm sm:text-base lg:text-lg">{children}</p>
  );
}