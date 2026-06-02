import { useSelector } from "react-redux";
import PhoneNumber from "./PhoneNumber";
import CodePhone from "./CodePhone";
import UserName from "./UserName";

export default function Login() {
    const marhale=useSelector(state=>state.Login.s)
    if(marhale==='phoneNumber'){
        return <PhoneNumber/>
    }
    if(marhale==='codePhone'){
        return <CodePhone/>
    }
    if(marhale==='userName'){
        return <UserName/>
    }
  
}
