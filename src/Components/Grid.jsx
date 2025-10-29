import React from "react";
import Card from "./Card";

function Grid() {
  const items = [
    { title: "Item 1", image: "https://picsum.photos/200?1" },
    { title: "Item 2", image: "https://picsum.photos/200?2" },
    { title: "Item 3", image: "https://picsum.photos/200?3" },
    { title: "Item 4", image: "https://picsum.photos/200?4" },
    { title: "Item 5", image: "https://picsum.photos/200?5" },
    { title: "Item 6", image: "https://picsum.photos/200?6" },
  ];

  return (
    <div className="grid">
      {items.map((item, index) => (
        <Card key={index} title={item.title} image={item.image} />
      ))}
    </div>
  );
}

export default Grid;
