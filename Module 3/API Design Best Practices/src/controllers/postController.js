const service = require('../services/postService');
const http = require('../utils/http');
const missing = res => http.sendError(res,404,{code:'NOT_FOUND',message:'Post not found'});
exports.listPosts = (req,res) => {
  const {data,meta} = service.listPosts(req.query);
  return http.sendList(res,data,meta);
};
exports.getPost = (req,res) => {
  const post = service.getPost(req.params.id);
  return post ? http.sendOk(res,post) : missing(res);
};
exports.createPost = (req,res) => {
  const {title,author} = req.body || {};
  if(typeof title !== 'string' || !title.trim() || typeof author !== 'string' || !author.trim()) return http.sendError(res,400,{code:'VALIDATION_ERROR',message:'Title and author are required'});
  return http.sendCreated(res,service.createPost({title,author}));
};
exports.likePost = (req,res) => {
  const post = service.likePost(req.params.id);
  return post ? http.sendCreated(res,{postId:post.id,likes:post.likes}) : missing(res);
};
exports.explode = () => service.explode();
