import React from "react";

function BookTitle(props) {
  return (
    <div>
      <label>title: {props.title}</label>
      <br></br>
      <input
        onChange={props.onTitleChange}
        value={props.title}
      />
    </div>
  );
}

export default BookTitle;
