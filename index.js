//1. import json-server
const jsonServer=require('json-server')

//2. Create an instance of jsonServer
const server=jsonServer.create()

//3.Create a middleware 
const middleware=jsonServer.defaults()

//4. Create router
const router=jsonServer.router('db.json')

//5.
server.use(middleware)
server.use(router)

//6.Define port
const PORT =process.env.PORT||3000

// 7
server.listen(PORT,()=>{
    console.log(`The json-server routing on the port ${PORT}`);
    
})