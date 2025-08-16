// npm install mongodb
// mongodb+srv://tkakddudn:<db_password>@ny.ku7frtx.mongodb.net/

import { MongoClient } from "mongodb";

// const url = 'mongodb+srv://tkakddudn:sHbzOBdYysrdfxuu@ny.ku7frtx.mongodb.net/?retryWrites=true&w=majority'
const url = `${process.env.MONGODB_URL}?retryWrites=true&w=majority`
const options = {};
let connectDB: Promise<MongoClient>;

// 전체 프로젝트에 설정 (타임스크립트 전용)
declare global{
    var _mongo: Promise<MongoClient> | undefined;
}

// npm run dev 개발환경일때
if(process.env.NODE_ENV === 'development'){
    if (!global._mongo) {
        global._mongo = new MongoClient(url, options).connect();
    }
    connectDB = global._mongo
} else {
    // npm run bulid 배포용 진짜 실행파일 일때
    connectDB = new MongoClient(url, options).connect();
}

export { connectDB }; // 몽고DB 연결을 다른 파일에서 사용할 수 있게 export

// 다른파일에서 사용법
// const db = (await onnectDB).db('데이터베이스명')

// 전체검색
// let allData = await db.collection('폴더명').find().toArray();

// 조건에 맞는 것 검색
// let data = await db.collection('컬렉션명').find({'키 : 값'})

// 새로입력
// let data = await db.collection('컬렉션명').find({'키1 : 값1, '키2 : 값2'})
    
// 변경
// await db.collection('컬렉션명').insertOne({'키 : 원래값}, {set{'키2 : 값2'}})

// 해당 항목 삭제
// await db.collection('컬렉션명').deleteOne({'키 : 값'})