const service = require('../services/postService');

exports.getAllPosts = async (req, res) => {
  const posts = await service.getAll();
  res.json(posts);
};

exports.getPostById = async (req, res) => {
  const post = await service.getById(req.params.id);
  if (!post) return res.status(404).send('Not found');
  res.json(post);
};

exports.updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const post = await Post.findByIdAndUpdate(
    id,
    { title, content },
    { new: true }
  );

  res.json(post);
};

exports.createPost = async (req, res) => {
  const newPost = await service.create(req.body);
  res.status(201).json(newPost);
};

exports.updatePost = async (req, res) => {
  const updated = await service.update(req.params.id, req.body);
  res.json(updated);
};

exports.deletePost = async (req, res) => {
  await service.remove(req.params.id);
  res.status(204).send();
};