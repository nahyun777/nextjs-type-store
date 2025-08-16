// src/pages/api/signup.ts
// REST API : GET(주소만), POST(보안강화), DELETE, UPDATE

import { connectDB } from "@/Utils/db";
// import { connect } from "http2";
import { NextApiRequest, NextApiResponse } from "next";

// mongodb+srv://tkakddudn:<db_password>@ny.ku7frtx.mongodb.net/?retryWrites=true&w=majority&appName=ny
// mongodb+srv://tkakddudn:<db_password>@ny.ku7frtx.mongodb.net/

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    // http://localhost:3000/api/signup
    console.log('들어옴')
    // 아이디(비밀번호), 비밀번호 받아서 DB에 insertOne(POST요청)

    // CORS 설정(다른 포트에 대해 연결 허용) : 테스트를 위해 모든  IP 허용
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    

    if (req.method === "OPTIONS") {
        return res.status(200).end();

        // // 테스트코드
        // let db = (await connectDB).db('mydb')
        // let userList = await db.collection('user').find().toArray();
        // console.log(userList);
    }
    
    try {
        // 아이디, 비밀번호 받아서 DB에 insertOne(POST요청)
        if (req.method == 'POST') {
            console.log('POST')
            console.log(req.body)
            // req.body : {email:'', password:''}
            let email : string = req.body.email;
            let password: string = req.body.password;
            
            // insertOne
            let db = (await connectDB).db('mydb');
            await db.collection('user').insertOne({ 'email': email, 'password': password });
            return res.status(200).json({success:'OK'})
            
        } else {
            console.log('POST 아님')
        }
    }
    catch (error) {
        // 서버 오류 500으로 응답
        res.status(500).json({error:'서버 오류 발생'})
    }


}