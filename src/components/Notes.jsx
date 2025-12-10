import React, { useContext, useEffect } from "react";
import notesContext from "../context/notes/notesContext";
import NoteItem from "./NoteItem.jsx";
import AddNotes from "./AddNotes.jsx";

const Notes = (props) => {
  const context = useContext(notesContext);
  const { notes, getNotes } = context;
  useEffect(() => {
    getNotes();
  }, []);
  return (
    <>
      <AddNotes />
      <div className="row my-3">
        <h1>Your notes</h1>
        {notes.map((note) => {
          return <NoteItem key={note._id} note={note} />;
        })}
      </div>
    </>
  );
};

export default Notes;
