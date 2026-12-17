exports.sendList = (res, data, meta) => res.status(200).json({data, meta});
exports.sendCreated = (res, data) => res.status(201).json({data});
exports.sendOk = (res, data) => res.status(200).json({data});
exports.sendError = (res, status, {code,message}) => res.status(status).json({error:{code,message}});
