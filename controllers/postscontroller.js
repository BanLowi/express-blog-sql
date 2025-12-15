const posts = require("../data/posts");
const connection = require("../data/connection");

function index(req, res) {

    const sql = "SELECT * FROM posts";

    connection.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({ error: true, message: "Database query fail" })
        };

        res.status(200).json(result);
    })

};

function show(req, res) {
    const id = parseInt(req.params.id);

    const sql = `
                    SELECT posts.id AS "ID", posts.title AS "Title", posts.content AS "Content", tags.label AS "Tags" 
                    FROM posts
                    JOIN post_tag ON posts.id = post_id
                    JOIN tags ON post_tag.tag_id = tag_id 
                `;


    connection.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({ error: true, message: "Database query fail" })
        };

        res.status(200).json(result);
    })
}

function store(req, res) {

    const newId = posts[posts.length - 1].id + 1;

    const newPost = {
        id: newId,
        title: req.body.title,
        content: req.body.content,
        image: req.body.image,
        tags: req.body.tags
    };

    posts.push(newPost);

    res.status(201).json(newPost);
}

function update(req, res) {

    const id = parseInt(req.params.id)

    const findPost = posts.find(post => post.id == id);

    if (!findPost) {

        return res.status(404).json({
            error: "Not Found",
            message: "Post not found"
        })
    }

    findPost.title = req.body.title;
    findPost.image = req.body.image;
    findPost.content = req.body.content;
    findPost.tags = req.body.tags;

    res.send(`Update the post with this id: ${req.params.id}`)
}

function modify(req, res) {
    res.send(`Modify a part of the post with this id: ${req.params.id}`)
}

function destroy(req, res) {
    const id = parseInt(req.params.id)

    const sql = `DELETE FROM posts WHERE id = ${id}`;

    connection.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({ error: true, message: "Database query fail" })
        };

        res.status(204).json(result);
    })
}

module.exports = { index, show, store, update, modify, destroy }