import Image from "next/image";
import { getPublicPngSize } from "../lib/imageSize";

type PhoneScreensProps = {
  screens: readonly { src: string; alt: string; caption: string }[];
};

/** Phone screens side by side. On small phones the row scrolls sideways. */
export default function PhoneScreens({ screens }: PhoneScreensProps) {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0">
      {screens.map((screen) => (
        <li key={screen.src} className="w-[62%] max-w-[230px] shrink-0 snap-center sm:w-[210px]">
          <Image
            src={screen.src}
            alt={screen.alt}
            {...getPublicPngSize(screen.src)}
            sizes="230px"
            className="h-auto w-full rounded-[1.6rem] border-[6px] border-[#0d1b2e] shadow-lg"
          />
          <p className="mt-3 text-center text-sm leading-relaxed text-gray-600">{screen.caption}</p>
        </li>
      ))}
    </ul>
  );
}
