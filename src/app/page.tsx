"use client";

import Image from "next/image";
import NaverMapStore from "./components/NaverMap/NaverMapStore";
import { useEffect, useState } from "react";

interface Store{
    상호명: string;
    상권업종대분류명: string;
    법정동명: string;
    도로명: string;
    경도: number;
    위도 : number;
}

export default function Home() {

  const [stores, setStores] = useState<Store[]>([]);
  

  useEffect(() => {
     fetch("/api/store/incheon")
      .then((res) => res.json()) // JSON 데이터로 변환
      .then((data) => {
        console.log("받은 데이터:", data); // 콘솔에 데이터 출력
        setStores(data); // 상태에 데이터 저장
      })
      .catch((err) => {
        console.error("데이터 로딩 실패:", err); // 오류 처리
      });
    
  },[])

    
    
    // //http://localhost:3000/api/store/inchen

    // 받아온 데이터 console.log



  return (
    <div>
      {/* w- : width
          h- : height
          p- : padding (px- : 위아래, py- : 양옆,ps- : 왼쪽,pe- : 오른쪽, pt- : 위,pb- : 아래)
          m- : margin
          text- : 글자
          bg- : 배경색
          rounded- : 테두리 둥글게
          border- : 테두리 색상
          flex- : display:flex */}
      {/* <div className="text-blue-400 bg-purple-400 w-[250px] h-[250px] flex justify-center items-center m-[16px] p-[16px] rounded-[20px] border-[4px] border-black hover:text-white transition-all">
        hello world           
      </div> */}
      <NaverMapStore stores={ stores} />
    </div>
  );
}
