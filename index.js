import express from "express"
import cors from "cors"
import { MongoClient } from "mongodb"

// DB

const mongodb = new MongoClient( "mongodb://localhost:27017/pulstack" )
await mongodb.connect()
const usersCollection = mongodb.db().collection( "login" )

// Server

const server = express()

server.use( cors() )
server.use( express.json() )

server.get( "/", ( _, res ) => res.send( "use /login" ) )

server.get( "/login", async ( req, res ) => {

	const users = await usersCollection.find()

	res.send( user )
} )

server.post( "/user", async ( req, res ) => {

	await usersCollection.insertOne( { age: req.body.age } )

	res.send( { ok: 1 } )
} )

server.listen( 3_000, () => console.info( 3_000 ) )