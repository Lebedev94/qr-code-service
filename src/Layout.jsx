import {Routes, Route} from "react-router-dom"
import {Navigation} from "./Components/Navigation/Navigation";
import {QrCodeGenerator} from "./Components/QrCodeGenerator/QrCodeGenerator";
import {QrCodeScanner} from "./Components/QrCodeScanner/QrCodeScanner";
import {ScanHistory} from "./Components/ScanHistory"
import {GenerateHistory} from "./Components/GenerateHistory"


export const Layout = () => {
    return (
       <div>
           <Navigation/>
           <Routes>
               <Route path="/generate" element={<QrCodeGenerator/>}/>
               <Route path="/scan" element={<QrCodeScanner/>}/>
               <Route path="/scan-history" element={<ScanHistory/>}/>
               <Route path="/generate-history" element={<GenerateHistory/>}/>
           </Routes>
       </div>

    )
}