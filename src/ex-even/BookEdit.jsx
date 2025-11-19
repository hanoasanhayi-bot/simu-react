import BookTitle from "./BookTitle";
import React, { useState } from "react";

function BookEdit(props) {
  const [title, setTitle] = useState("Titre");

  return (
    <form>
      <BookTitle
        onTitleChange={(e) => setTitle(e.target.value)}
        title={title}
      />
    </form>
  );
}

export default BookEdit;
