const store = require('../data/postStore');
function positive(value, fallback) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : fallback;
}
exports.listPosts = (query = {}) => {
  const page = positive(query.page, 1);
  const limit = Math.min(positive(query.limit, 2), 100);
  const rows = store.getAllPosts();
  const total = rows.length;
  const offset = (page - 1) * limit;
  return {data:rows.slice(offset, offset+limit),meta:{page,limit,total,pages:Math.ceil(total/limit)}};
};
exports.getPost = id => store.getPostById(id);
exports.createPost = ({title,author}) => store.createPost({title,author});
exports.likePost = id => store.incrementLikes(id);
exports.explode = () => { throw new Error('Simulated internal failure'); };
