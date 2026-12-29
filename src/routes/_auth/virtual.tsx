import { createFileRoute } from "@tanstack/react-router";
import { useVirtualizer } from "@tanstack/react-virtual";
import { FC, useRef, useState } from "react";

export const Route = createFileRoute("/_auth/virtual")({
  component: () => <TestDOM />,
});

const listArr = new Array(3000).fill(0).map((_, index) => index);
const TestDOM: FC = () => {
  const [list, setList] = useState(listArr);
  const emojiList = ["🖥", "⌚️", "🐶", "🦊", "🐯", "🙉", "🥏", "🚒"];
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: list.length, // number of rows will be appearing in viewport
    getScrollElement: () => parentRef.current, // parent container
    estimateSize: () => 56, // size of each element
  });

  const addNew = () => {
    setList([...list, 0]);
  };
  return (
    <div className="h-[800px] overflow-auto" ref={parentRef}>
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualItem) => {
          const listTmp = list[virtualItem.index];

          return (
            <div
              key={virtualItem.key}
              className="w-full"
              style={{
                position: "absolute",
                height: `${virtualItem.size}px`,
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              <div className="w-full border flex items-center">
                <img
                  src="https://www.loomly.com/hs-fs/hubfs/Imported_Blog_Media/earth-Apr-03-2024-12-19-31-1897-AM.gif?width=540&height=540&name=earth-Apr-03-2024-12-19-31-1897-AM.gif"
                  className="size-14"
                />
                <span>
                  {emojiList[Math.floor(Math.random() * emojiList.length)]}
                </span>
                <span className="text-white">Item {listTmp}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // return (
  //   <div className="flex flex-col w-full max-h-[800px] overflow-scroll border border-[red]">
  //     {list.map((_, index) => (
  //       <div key={index} className="w-full border flex h-14 gap-4 items-center">
  //         <img
  //           src="https://www.loomly.com/hs-fs/hubfs/Imported_Blog_Media/earth-Apr-03-2024-12-19-31-1897-AM.gif?width=540&height=540&name=earth-Apr-03-2024-12-19-31-1897-AM.gif"
  //           className="size-14"
  //         />
  //         <span>{emojiList[Math.floor(Math.random() * emojiList.length)]}</span>
  //         <span className="text-white">Item {index}</span>
  //       </div>
  //     ))}
  //   </div>
  // );
};
