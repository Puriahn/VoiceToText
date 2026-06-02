import Guest from "./Guest";
import Voice from "./voice";

export default function Left() {
  return (
    <div className={` m-5 flex flex-col justify-start text-left`}>
      <Guest />
      <div className="text-center mr-auto flex justify-center mx-auto max-w-[500px] items-center flex-col ">
        <p className="text-[#01B89F] font-bold text-3xl pt-10">
          تبدیل گفتار به متن
        </p>
        <p className="text-gray-400 font-bold text-sm pt-4 break-words">
          آوا با استفاده از هزاران ساعت ساعت گفتار با صدای افراد مختلف، زبان
          فارسی را یاد گرفته است و می‌تواند متن صحبت هارا بنویسید
        </p>
      </div>
      <Voice/>
    </div>
  );
}
