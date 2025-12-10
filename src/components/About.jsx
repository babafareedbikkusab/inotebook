import React, { useContext } from 'react'
import notesContext from '../context/notes/notesContext'
const About = () => {
  const a = useContext(notesContext);
  return (
    <div>
      This is About {a.name}
    </div>
  )
}

export default About
