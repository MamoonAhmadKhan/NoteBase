import NoteForm from "./NoteForm"

const NewNote = () => {
  return (
    <div className="py-4 px-6">
      <h1 className="font-bold text-3xl">New Note</h1>
      <NoteForm />
    </div>
  )
}

export default NewNote