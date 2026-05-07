import { useState } from "react"

export default function AppForm() {
    const [newPost, setNewPost] = useState(
        {
            author: "",
            title: "",
            body: "",
            public: false,
        }


    )

    function handleNewPost(e) {
        setNewPost({ ...newPost, [e.target.name]: e.target.value })

    }
    const [allPost, setAllPost] = useState([])
    function handleSubmit(e) {
        e.preventDefault()

        setAllPost([...allPost, newPost])
    }





return (
    <div>

        <h1>Inserisci un nuovo post</h1>
        <form onSubmit={handleSubmit}>
            <input type="text"
                name="author"
                placeholder="Inserisci autore"
                value={newPost.author}
                onChange={handleNewPost} />
            <input type="text"
                name="title"
                placeholder="Inserisci il titolo"
                value={newPost.title}
                onChange={handleNewPost} />
            <input type="text"
                name="body"
                placeholder="Inserisci il testo dell'articolo"
                value={newPost.body}
                onChange={handleNewPost} />
            <input type="checkbox"
                name="public"
                checked={newPost.public}
                onChange={handleNewPost} />
            <button>Invia articolo</button>
        </form>


        <div>
            {allPost.map((post, index) => (
                <div key={index} className="active">
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                    <p>Autore: {post.author}</p>
                </div>
            ))}
        </div>
    </div>
)
}