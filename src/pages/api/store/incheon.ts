//http://localhost:3000/api/store/incheon

import { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";
import Papa from "papaparse";


interface Store{
    상호명: string;
    상권업종대분류명: string;
    법정동명: string;
    도로명: string;
    경도: number;
    위도 : number;
}


//csv파일을 읽어서 원하는 부분만 남긴다음 React 부분에 전달
export default async function handler(req: NextApiRequest, res: NextApiResponse) {

  // HTTP보안 문제 혀용(CORS)
   res.setHeader("Access-Control-Allow-Origin", "*"); 
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    
  // ✅ 사전 요청(OPTIONS)이면 200 응답 후 종료
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  
    // npm install papaparse
    // npm install --save-dev @types/papaparse
    // papaparse (csv읽기 라이브러리)
    // src/assets/소상공인시장인천.csv
    // 상호명, 싱권업종대분류명, 법정동명, 도로명, 경도, 위도 => 하나의 배열 변수

    // 읽은 csv 데이터에서 Store 자료형에 해당하는 정보만 Store 배열에 담고 응답으로 전송(RESTAPI의 GET요청)

     try {
    // 1. CSV 파일 경로 (절대 경로로 접근)
    const filePath = path.join(process.cwd(), "src", "assets", "소상공인시장진흥공단_상가(상권)정보_인천_202503.csv");
    const fileContent = fs.readFileSync(filePath, "utf8");

    // 2. CSV 파싱
    const result = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
    });

    // 3. 필요한 필드만 필터링
    const stores: Store[] = (result.data as any[]).map((row) => ({
      상호명: row["상호명"],
      상권업종대분류명: row["상권업종대분류명"],
      법정동명: row["법정동명"],
      도로명: row["도로명"],
      경도: parseFloat(row["경도"]),
      위도: parseFloat(row["위도"]),
    }));

    res.status(200).json(stores);
  } catch (error) {
    console.error("CSV 파싱 에러:", error);
    res.status(500).json({ error: "데이터를 불러오는 데 실패했습니다." });
  }
    
}