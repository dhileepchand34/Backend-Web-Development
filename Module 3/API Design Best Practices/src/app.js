const express = require('express');
const postRoutes = require('./routes/postRoutes');
const {resetData} = require('./data/postStore');
const controller = require('./controllers/postController');
const http = require('./utils/http');
function createApp() {
  const app = express();
  app.use(express.json());
  app.use('/',postRoutes);
  app.get('/demo/failure',controller.explode);
  app.use((req,res)=>http.sendError(res,404,{code:'NOT_FOUND',message:'Resource not found'}));
  app.use((err,req,res,next)=>{
    if(res.headersSent) return next(err);
    if(err.type === 'entity.parse.failed') return http.sendError(res,400,{code:'BAD_REQUEST',message:'Invalid JSON'});
    console.error(err);
    return http.sendError(res,500,{code:'INTERNAL_ERROR',message:'Something went wrong'});
  });
  return app;
}
if(require.main === module) createApp().listen(3000,()=>console.log('API listening on port 3000'));
module.exports = {createApp,resetData};
