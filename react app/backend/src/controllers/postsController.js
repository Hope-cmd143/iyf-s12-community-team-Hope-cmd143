let posts = [
  { id: 1, title: 'Welcome to CommunityHub', body: 'First backend post.', author: 'Hope' },
];
let nextId = 2;

function getAllPosts(req, res) {
  res.status(200).json(posts);
}

function getPostById(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid post ID' });
  }

  const post = posts.find((item) => item.id === id);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  return res.status(200).json(post);
}

function createPost(req, res) {
  const { title, body, author } = req.body || {};
  if (!title || !body) {
    return res.status(400).json({ error: 'Title and body are required' });
  }

  const newPost = {
    id: nextId++,
    title: String(title).trim(),
    body: String(body).trim(),
    author: author ? String(author).trim() : 'Anonymous',
  };

  posts.push(newPost);
  return res.status(201).json(newPost);
}

function updatePost(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid post ID' });
  }

  const index = posts.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const { title, body, author } = req.body || {};
  if (!title || !body) {
    return res.status(400).json({ error: 'Title and body are required' });
  }

  posts[index] = {
    ...posts[index],
    title: String(title).trim(),
    body: String(body).trim(),
    author: author ? String(author).trim() : posts[index].author,
  };

  return res.status(200).json(posts[index]);
}

function deletePost(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid post ID' });
  }

  const index = posts.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const [deleted] = posts.splice(index, 1);
  return res.status(200).json({ message: 'Post deleted', post: deleted });
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,};
