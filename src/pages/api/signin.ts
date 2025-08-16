import { connectDB } from "@/Utils/db";
import { error } from "console";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    // http://localhost:3000/api/signup
    console.log('들어옴')
    // 아이디(비밀번호), 비밀번호 받아서 DB에 insertOne(POST요청)

    // CORS 설정(다른 포트에 대해 연결 허용) : 테스트를 위해 모든  IP 허용
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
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

        console.log(req.body)
        // req.body : {email:'', password:''}
        let email : string = req.body.email;
        let password: string = req.body.password;
        
        // insertOne
        let db = (await connectDB).db('mydb');
        // await db.collection('user').insertOne({ 'email': email, 'password': password });
        // return res.status(200).json({success:'OK'})
        let user = await db.collection('user').findOne({ 'email': email, 'password': password });
            
            if (user) {
            // user를 찾았다 (res.ok)
            return res.status(200).json({
                email: user.email,
                token:'1' // 로그인 권한 완료
            })
        } else {
            // user를 못찾았다(!res.ok)
            return res.status(401).json({
                error : '아이디 또는 비밀번호가 일치하지 않습니다'
            })
        }
        }
    }
    catch (error) {
        // 서버 오류 500으로 응답
        res.status(500).json({error:'서버 오류 발생'})
    }
}