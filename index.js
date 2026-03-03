import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

let posts = [
   {
      id: 1,
      title: "My First Blog Post",
      content: "This is the first post on this blog. To be very honest, I don't have much to write and I am not much of a writer but I am going to be a billionaire. That's delusional talk right there but it's delusion that keeps me moving. It's possible.",
      date: "2025-10-05T18:00:00Z",
      author: "Onifade Ayomikun",
      type: "Freestyle"
   },
   {
      id: 2,
      title: "Arsenal is Life", 
      content: "I have always thought about it a lot, what if I was born in the early 90s. Old enough to see my team win the league without a single defeat. Life is great but not really especially when you haven't won anything tangible in the last 5years. The thing is I just want to see my team lift the PL and UCL. Quite ambitious but I know at the very least, we would get one this season.",
      date: "2025-10-05T18:04:00Z",
      author: "Onifade Ayomikun",
      type: "Football",
   } 
];

let lastId = posts.length;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());



app.get("/", (req, res) => {
    res.render("index.ejs", { posts });  
});

app.get("/about", (req, res) => {
    res.render("about.ejs")
});

app.get("/contact", (req, res) => {
    res.render("contact.ejs")
});

app.get("/new", (req, res) => {
  res.render("edit.ejs", { heading: "New Post", submit: "Create Post" });
});

app.get("/modify/:id", (req, res) => {
    try {
        const id = req.params.id;
        const data = posts.find((post) => post.id == id);
        res.render("edit.ejs", {
            heading: "Edit Post",
            submit: "Update Post",
            post: data,
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching post" });
    }
});

app.post("/posts", (req, res) => {
    try {
        const now = new Date().toISOString();
        const newPost = {
        id: lastId + 1, 
        title: req.body.title,
        content: req.body.content,
        date: now,
        author: req.body.author,
        type: req.body.type
        }
        posts.push(newPost);
        res.redirect("/");        
    } catch (error) {
        res.status(500).json({ message: "Error creating Post"});
    }

});
app.post("/edit/:id", (req, res) => {
    const now = new Date().toISOString();
    const id = req.params.id;
    console.log(id, typeof id);
    const searchIndex = posts.findIndex((post) => post.id == id);
    const updatedPost = {
        id: id, 
        title: req.body.title || posts[searchIndex].title,
        author: req.body.author || posts[searchIndex].author,
        content: req.body.content || posts[searchIndex].content,
        type: req.body.type || posts[searchIndex].type,
        date: now
    };
    posts[searchIndex] = updatedPost;
    res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
    const id = req.params.id;
    console.log(id);
    const searchIndex = posts.findIndex((post) => post.id == id);
    if(searchIndex > -1) {
        posts.splice(searchIndex, 1);
        res.redirect("/");
    } else {
        res
        .status(404)
        .json({error: `Post with id ${id} not found. No posts were deleted.` });
  }
});

app.listen(port, () => {
    console.log(`Server running on Port ${port}`);
});